import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile, SITE_URL, skillGroups } from "@/data/profile";

const description = `${profile.name} — ${profile.role}. ${profile.summary}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} · Endpoint Management & Security Automation`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "Srikanth Budida",
    "Endpoint Management",
    "Microsoft Intune",
    "Microsoft 365",
    "Entra ID",
    "Defender for Endpoint",
    "Microsoft Purview",
    "Wazuh",
    "PowerShell",
    "Power Automate",
    "Cybersecurity",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: `${profile.name} · Endpoint Management & Security Automation`,
    description,
    url: SITE_URL,
    siteName: profile.name,
  },
  twitter: { card: "summary", title: profile.name, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#080b12" },
  ],
};

// Runs before paint so the saved/system theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  url: SITE_URL,
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: skillGroups.flatMap((g) => g.skills),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
