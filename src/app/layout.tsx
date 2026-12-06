import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GridBackground } from "@/components/ui/GridBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://codemuse.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Code Muse Technologies — Engineering Intelligence & Scalable Systems",
    template: "%s · Code Muse Technologies",
  },
  description:
    "Software engineering portfolio of Perpetual Ireri — full-stack development, backend architecture, AI integration and scalable digital products.",
  
  // THIS IS WHERE THE ICONS GO
  icons: {
    icon: "/icon.png", 
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  
  keywords: [
    "software engineer",
    "full-stack developer",
    "Next.js developer",
    "React developer",
    "Nairobi software developer",
    "Kenya software engineer",
    "AI integration",
    "backend architecture",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Code Muse Technologies",
    title: "Code Muse Technologies — Engineering Intelligence & Scalable Systems",
    description:
      "Full-stack software engineer building intelligent digital experiences, scalable applications and robust backend systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Muse Technologies — Engineering Intelligence & Scalable Systems",
    description:
      "Full-stack software engineer building intelligent digital experiences, scalable applications and robust backend systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: profile.location },
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Code Muse Technologies",
    url: siteUrl,
    description:
      "Software engineering portfolio — full-stack development, backend architecture, AI integration and scalable digital products.",
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-fg font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <GridBackground />
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        {children}
      </body>
    </html>
  );
}