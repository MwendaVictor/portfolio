"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { Mail, Phone, MapPin, Loader2, CheckCircle2, XCircle, Paperclip, X } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { personal, projectTypeOptions } from "@/data/content";

type Status = "idle" | "loading" | "success" | "error";
type Mode = "contact" | "project";
type Currency = "USD" | "KES";

const fieldInputClass =
  "w-full rounded-xl border border-border bg-background-elevated px-4 py-3 text-sm text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-brand-blue-bright";

export default function Contact() {
  const [mode, setMode] = useState<Mode>("contact");

  return (
    <Section id="contact" className="bg-background-elevated/40">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something"
        subtitle="Reach out directly, or send a project request and I'll review it personally. You'll get an instant confirmation email either way."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6">
            <ContactLine icon={Mail} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
            <ContactLine icon={Phone} label="Phone / WhatsApp" value={personal.phone} href={`https://wa.me/${personal.whatsapp}`} />
            <ContactLine icon={MapPin} label="Location" value={personal.location} />
          </div>

          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-background p-6 text-center">
            <p className="text-sm font-medium text-foreground">Scan to explore my work</p>
            <div className="rounded-xl bg-white p-3">
              <QRCodeSVG
                value={personal.qrValue}
                size={148}
                fgColor="#05070f"
                bgColor="#ffffff"
                level="M"
              />
            </div>
            <p className="max-w-[220px] text-xs text-muted">
              Scan to open my GitHub profile and browse the code behind these projects.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-background p-6 text-center">
            <p className="text-sm font-medium text-foreground">Support my work</p>
            <div className="rounded-xl bg-white p-3">
              <Image src={personal.supportQr} alt="Scan to support my work" width={148} height={148} />
            </div>
            <p className="max-w-[220px] text-xs text-muted">
              Scan to send a tip - appreciated but never required.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
          <div className="mb-6 inline-flex rounded-full border border-border bg-background-elevated p-1">
            <button
              onClick={() => setMode("contact")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                mode === "contact" ? "bg-brand-blue text-white" : "text-muted"
              }`}
            >
              Quick message
            </button>
            <button
              onClick={() => setMode("project")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                mode === "project" ? "bg-brand-blue text-white" : "text-muted"
              }`}
            >
              Project request
            </button>
          </div>

          {mode === "contact" ? <ContactForm /> : <ProjectRequestForm />}
        </div>
      </div>
    </Section>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue-bright">
        <Icon size={17} />
      </span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
      {content}
    </a>
  ) : (
    content
  );
}

function StatusNote({ status, errorMessage }: { status: Status; errorMessage?: string }) {
  if (status === "success") {
    return (
      <p className="flex items-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
        <CheckCircle2 size={16} />
        Thanks! Check your inbox for a confirmation email.
      </p>
    );
  }
  if (status === "error") {
    return (
      <p className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
        <XCircle size={16} />
        {errorMessage || "Something went wrong. Please try again."}
      </p>
    );
  }
  return null;
}

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(undefined);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed to send message");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : undefined);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <Field label="Email" name="email" type="email" required />
      <Field label="Message" name="message" as="textarea" rows={5} required />
      <SubmitButton status={status} />
      <StatusNote status={status} errorMessage={errorMessage} />
    </form>
  );
}

function ProjectRequestForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>();
  const [proposalFile, setProposalFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [projectType, setProjectType] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setFileError(undefined);
    if (file && file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setFileError("Please choose a PDF file.");
      e.target.value = "";
      setProposalFile(null);
      return;
    }
    if (file && file.size > 8 * 1024 * 1024) {
      setFileError("File is too large — please keep it under 8MB.");
      e.target.value = "";
      setProposalFile(null);
      return;
    }
    setProposalFile(file);
  }

  function clearFile() {
    if (fileInputRef.current) fileInputRef.current.value = "";
    setProposalFile(null);
    setFileError(undefined);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(undefined);
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("projectType") === "Other") {
      const other = String(data.get("projectTypeOther") ?? "").trim();
      if (!other) {
        setStatus("error");
        setErrorMessage("Please specify your project type.");
        return;
      }
      data.set("projectType", other);
    }
    data.delete("projectTypeOther");

    const budgetAmount = String(data.get("budget") ?? "").trim();
    data.set("budget", budgetAmount ? `${currency === "KES" ? "KSh" : "$"} ${budgetAmount}` : "");
    data.delete("currency");

    try {
      const res = await fetch("/api/project-request", {
        method: "POST",
        body: data,
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed to send request");
      setStatus("success");
      form.reset();
      setProposalFile(null);
      setProjectType("");
      setCurrency("USD");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : undefined);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required />
        <div className="flex flex-col gap-2 text-sm">
          <span className="text-muted">Budget (optional)</span>
          <div className="flex gap-2">
            <select
              name="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Currency"
              className={`${fieldInputClass} w-[104px] shrink-0 px-2`}
            >
              <option value="USD">USD ($)</option>
              <option value="KES">KES (KSh)</option>
            </select>
            <input
              name="budget"
              placeholder={currency === "USD" ? "e.g. 500 - 1000" : "e.g. 50,000 - 100,000"}
              className={fieldInputClass}
            />
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Project type"
          name="projectType"
          as="select"
          options={projectTypeOptions}
          required
          onChange={(e) => setProjectType(e.target.value)}
        />
        <Field label="Timeline" name="timeline" placeholder="e.g. 2-3 weeks" />
      </div>
      {projectType === "Other" ? (
        <Field
          label="Please specify your project type"
          name="projectTypeOther"
          placeholder="What kind of project is it?"
          required
        />
      ) : null}
      <Field
        label="Project description"
        name="description"
        as="textarea"
        rows={5}
        required={!proposalFile}
        placeholder={
          proposalFile ? "Optional — your uploaded proposal covers the details." : "Tell me about the project..."
        }
      />

      <div className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Project proposal (optional — PDF only)</span>
        {/* Input stays mounted (just visually hidden) so FormData still picks up the file on submit */}
        <input
          ref={fileInputRef}
          id="project-proposal-input"
          type="file"
          name="proposal"
          accept="application/pdf,.pdf"
          className={proposalFile ? "hidden" : "sr-only"}
          onChange={onFileChange}
          tabIndex={proposalFile ? -1 : undefined}
        />
        {proposalFile ? (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background-elevated px-4 py-3">
            <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
              <Paperclip size={15} className="shrink-0 text-brand-blue-bright" />
              <span className="truncate">{proposalFile.name}</span>
            </span>
            <button
              type="button"
              onClick={clearFile}
              className="shrink-0 text-muted hover:text-foreground"
              aria-label="Remove file"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <label
            htmlFor="project-proposal-input"
            className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-border bg-background-elevated px-4 py-4 text-center text-xs text-muted transition-colors hover:border-brand-blue-bright hover:text-brand-blue-bright"
          >
            Click to upload a PDF proposal — you can skip this if you fill in the description above.
          </label>
        )}
        {fileError ? <p className="text-xs text-red-400">{fileError}</p> : null}
      </div>

      <SubmitButton status={status} label="Send Project Request" />
      <StatusNote status={status} errorMessage={errorMessage} />
    </form>
  );
}

function SubmitButton({ status, label = "Send Message" }: { status: Status; label?: string }) {
  return (
    <button
      type="submit"
      disabled={status === "loading"}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dim disabled:cursor-not-allowed disabled:opacity-60"
    >
      {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : null}
      {status === "loading" ? "Sending..." : label}
    </button>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  as,
  rows,
  placeholder,
  options,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "textarea" | "select";
  rows?: number;
  placeholder?: string;
  options?: string[];
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-muted">
        {label}
        {required ? <span className="text-brand-green"> *</span> : null}
      </span>
      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={rows}
          placeholder={placeholder}
          onChange={onChange}
          className={fieldInputClass}
        />
      ) : as === "select" ? (
        <select name={name} required={required} defaultValue="" onChange={onChange} className={fieldInputClass}>
          <option value="" disabled>
            Select a project type
          </option>
          {options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          onChange={onChange}
          className={fieldInputClass}
        />
      )}
    </label>
  );
}
