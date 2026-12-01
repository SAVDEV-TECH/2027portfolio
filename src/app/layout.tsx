import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = `${SITE_CONFIG.name} — ${SITE_CONFIG.headline}`;

export const viewport: Viewport = {
  themeColor: "#0B1120",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.subheadline,
  keywords: [
    "Saviour Henry Samuel",
    "Full-Stack Developer",
    "AI-Enabled Software Engineer",
    "Next.js Developer",
    "TypeScript Engineer",
    "PostgreSQL",
    "Supabase",
    "React Developer Nigeria",
    "Remote Full-Stack Engineer",
    "Port Harcourt Software Engineer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.github }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: siteTitle,
    description: SITE_CONFIG.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: SITE_CONFIG.subheadline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  jobTitle: SITE_CONFIG.headline,
  description: SITE_CONFIG.subheadline,
  email: `mailto:${SITE_CONFIG.email}`,
  telephone: SITE_CONFIG.phone,
  url: SITE_CONFIG.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Port Harcourt",
    addressCountry: "NG",
  },
  sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.github],
  knowsAbout: [
    "Next.js",
    "TypeScript",
    "React.js",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "Node.js",
    "AI-Assisted Software Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0B1120] text-[#F8FAFC] flex flex-col page-ambient">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
