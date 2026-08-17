import Link from "next/link";
import { Mail } from "lucide-react";
import { personal, socials, footer } from "@/data/content";
import { Container } from "@/components/ui/Section";
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon, WhatsappIcon } from "@/components/icons/BrandIcons";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsappIcon,
  mail: Mail,
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated">
      <Container className="flex flex-col items-center gap-6 py-12 text-center">
        <Link href="/" className="font-display text-lg font-semibold text-brand-white">
          Victor<span className="text-gradient">.dev</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {socials.map((social) => {
            const Icon = iconMap[social.icon as keyof typeof iconMap];
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-brand-blue-bright hover:text-brand-blue-bright"
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>

        <p className="text-sm text-muted">
          {personal.email} &middot; {personal.phone}
        </p>

        <div className="h-px w-full max-w-md bg-border" />

        <p className="text-sm text-muted">
          {footer.text} &copy; {footer.year} All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
