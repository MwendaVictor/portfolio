import Image from "next/image";
import Link from "next/link";
import { Download, Mail, ArrowDown, ArrowRight } from "lucide-react";
import { personal, projects } from "@/data/content";
import { Container } from "@/components/ui/Section";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-grid pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-blue/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-green/10 blur-[100px]" />
      </div>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background-elevated px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand-green">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            Available for freelance &amp; full-time work
          </span>

          <h1 className="font-display text-4xl font-semibold leading-tight text-brand-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {personal.name.split(" ")[0]} —{" "}
            <span className="text-gradient">{personal.title}</span>
          </h1>

          <p className="max-w-xl text-lg text-muted">{personal.summary}</p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-brand-green/85"
            >
              Learn more about Victor
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/about#contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dim"
            >
              <Mail size={16} />
              Contact Me
            </Link>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand-blue-bright hover:text-brand-blue-bright"
            >
              <Download size={16} />
              View / Download Resume
            </a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
            <Stat value="3+" label="Years experience" />
            <Stat value={`${projects.length}`} label="Featured projects" />
            <Stat value="98%" label="Best model accuracy" />
          </div>
        </div>

        <div className="relative mx-auto animate-float">
          <div className="glow-blue relative aspect-square w-64 overflow-hidden rounded-3xl border border-border sm:w-80">
            <Image src={personal.avatar} alt={personal.name} fill className="object-cover" priority />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-background-elevated px-4 py-3 shadow-lg">
            <p className="text-xs text-muted">Based in</p>
            <p className="text-sm font-medium text-brand-white">Kenya 🇰🇪</p>
          </div>
          <div className="absolute -right-5 -top-5 rounded-2xl border border-border bg-background-elevated px-4 py-3 shadow-lg">
            <p className="text-xs text-muted">Lead Engineer</p>
            <p className="text-sm font-medium text-brand-white">Somo Serve</p>
          </div>
        </div>
      </Container>

      <Link
        href="/about"
        aria-label="Go to the rest of the portfolio"
        className="mx-auto mt-16 flex w-fit animate-bounce items-center justify-center text-muted"
      >
        <ArrowDown size={22} />
      </Link>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-semibold text-brand-white">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
