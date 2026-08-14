import { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>;
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-14 flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background-elevated px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand-blue-bright">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-semibold text-brand-white sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={`text-muted ${align === "center" ? "max-w-2xl" : "max-w-2xl"} text-base sm:text-lg`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
