import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { personal, socials, siteUrl } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const titleDefault = `${personal.name} — ${personal.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: titleDefault,
    template: `%s — ${personal.name}`,
  },
  description: personal.summary,
  keywords: [
    personal.name,
    "Full-Stack Developer",
    "Lead Software Engineer",
    "Software Developer Kenya",
    "React Developer",
    "Next.js Developer",
    "Python Developer",
    ".NET Developer",
    "Graphic Designer Kenya",
    "Favio Sorts",
  ],
  authors: [{ name: personal.name, url: siteUrl }],
  creator: personal.name,
  publisher: personal.name,
  category: "technology",
  applicationName: `${personal.name} Portfolio`,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: titleDefault,
    description: personal.tagline,
    url: siteUrl,
    siteName: `${personal.name} Portfolio`,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description: personal.tagline,
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  url: siteUrl,
  image: `${siteUrl}${personal.avatar}`,
  jobTitle: personal.title,
  description: personal.summary,
  email: `mailto:${personal.email}`,
  // Deliberately no `telephone` field — the mobile number is kept out of
  // structured data / search-engine indexing. It's still shown on-page in
  // the Contact section for visitors who reach the site directly.
  address: {
    "@type": "PostalAddress",
    addressLocality: personal.location,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Karatina University",
  },
  worksFor: {
    "@type": "Organization",
    name: "Favio Sorts",
  },
  sameAs: socials
    .filter((social) => social.icon !== "mail" && social.icon !== "whatsapp")
    .map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-blue selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
