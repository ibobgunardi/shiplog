import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { changelog, person, site, skills } from "@/lib/profile";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: "Shiplog",
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  keywords: [
    "Bobi Gunardi",
    "full-stack engineer",
    "full-stack developer Indonesia",
    "Laravel developer",
    "React TypeScript developer",
    "Go developer",
    "forward deployed engineer",
    "AI agents",
    "Claude API",
    "remote developer Indonesia",
    "Jakarta",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: "Shiplog · Bobi Gunardi",
    locale: "en_US",
    firstName: "Bobi",
    lastName: "Gunardi",
    username: "ibobgunardi",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Vercel to verify Search Console / Bing Webmaster Tools.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0b",
  colorScheme: "dark",
};

const current = changelog.filter((r) => r.period.includes("now"));

// schema.org ProfilePage: tells search engines this page is about one person.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  name: site.title,
  description: site.description,
  dateCreated: "2026-12-10",
  dateModified: site.updated,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: person.name,
    alternateName: "ibobgunardi",
    givenName: "Bobi",
    familyName: "Gunardi",
    jobTitle: "Full-stack engineer",
    description: site.description,
    image: `${site.url}${site.photo}`,
    url: site.url,
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressRegion: "West Java", addressCountry: "ID" },
    worksFor: current.map((r) => ({ "@type": "Organization", name: r.org.split(",")[0] })),
    knowsLanguage: ["id", "en"],
    knowsAbout: Array.from(new Set(skills.flatMap((s) => s.items))).slice(0, 30),
    sameAs: [person.links.github, person.links.linkedin, site.repo],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${code.variable} antialiased`}>
      <head>
        <link rel="me" href={person.links.github} />
        <link rel="me" href={person.links.linkedin} />
      </head>
      <body className="min-h-screen bg-bg text-text">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
