import { NextResponse } from "next/server";
import { insertProjectRequest } from "@/lib/db";
import { sendAutoReply, sendOwnerNotification } from "@/lib/mailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PROPOSAL_BYTES = 8 * 1024 * 1024; // 8MB

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const projectType = String(formData.get("projectType") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const budget = String(formData.get("budget") ?? "").trim() || undefined;
  const timeline = String(formData.get("timeline") ?? "").trim() || undefined;

  const proposal = formData.get("proposal");
  const hasProposal = proposal instanceof File && proposal.size > 0;

  if (!firstName || !lastName || !email || !projectType) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }
  if (!description && !hasProposal) {
    return NextResponse.json(
      { error: "Add a project description, or upload a PDF project proposal." },
      { status: 400 }
    );
  }

  let proposalBuffer: Buffer | null = null;
  let proposalFilename: string | undefined;

  if (hasProposal) {
    const file = proposal as File;
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      return NextResponse.json({ error: "Project proposal must be a PDF file." }, { status: 400 });
    }
    if (file.size > MAX_PROPOSAL_BYTES) {
      return NextResponse.json({ error: "Project proposal PDF must be under 8MB." }, { status: 400 });
    }
    proposalBuffer = Buffer.from(await file.arrayBuffer());
    proposalFilename = file.name;
  }

  const storedDescription = description || "(No description provided — see attached PDF proposal.)";

  try {
    insertProjectRequest({
      firstName,
      lastName,
      email,
      projectType,
      description: storedDescription,
      budget,
      timeline,
      proposalFilename,
    });
  } catch (err) {
    console.error("[api/project-request] failed to store submission", err);
    return NextResponse.json({ error: "Could not save your request. Please try again." }, { status: 500 });
  }

  const summaryText = [
    `${firstName} ${lastName} (${email})`,
    `Project type: ${projectType}`,
    budget ? `Budget: ${budget}` : null,
    timeline ? `Timeline: ${timeline}` : null,
    proposalFilename ? `Attached proposal: ${proposalFilename}` : null,
    `Description:\n${storedDescription}`,
  ]
    .filter(Boolean)
    .join("\n");

  const [autoReply, ownerNotice] = await Promise.allSettled([
    sendAutoReply({ to: email, firstName, kind: "project request" }),
    sendOwnerNotification({
      subject: `New project request from ${firstName} ${lastName}`,
      replyTo: email,
      text: summaryText,
      attachments:
        proposalBuffer && proposalFilename
          ? [{ filename: proposalFilename, content: proposalBuffer, contentType: "application/pdf" }]
          : undefined,
    }),
  ]);

  if (autoReply.status === "rejected") console.error("[api/project-request] auto-reply failed", autoReply.reason);
  if (ownerNotice.status === "rejected")
    console.error("[api/project-request] owner notification failed", ownerNotice.reason);

  return NextResponse.json({ ok: true });
}
