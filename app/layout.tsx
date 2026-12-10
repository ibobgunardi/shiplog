import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { person, site } from "@/lib/profile";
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
  keywords: [
    "Bobi Gunardi",
    "full-stack engineer",
    "forward deployed engineer",
    "Laravel",
    "React",
    "TypeScript",
    "Go",
    "AI agents",
    "Claude API",
    "Indonesia",
    "remote",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: "Shiplog · Bobi Gunardi",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0b",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: "Full-stack engineer",
  url: site.url,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressRegion: "West Java", addressCountry: "ID" },
  sameAs: [person.links.github, person.links.linkedin],
  knowsAbout: ["Laravel", "PHP", "React", "TypeScript", "Go", "Docker", "Claude API", "AI agents", "Payments", "ERP"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${code.variable} antialiased`}>
      <body className="min-h-screen bg-bg text-text">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
