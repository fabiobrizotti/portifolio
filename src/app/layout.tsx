import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ConsentBanner } from "@/components/ConsentBanner";
import { Navbar } from "@/components/Navbar";
import { THEME_BOOTSTRAP_SCRIPT } from "@/lib/theme";
import { BRAND_COLORS } from "@/lib/brand-palette";
import { SITE_URL } from "@/data/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const baseUrl = SITE_URL;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: BRAND_COLORS.icon.background,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Fabio Brizotti | Desenvolvedor Autônomo & IA",
  description: "Portfólio de Fabio Brizotti: Desenvolvedor Autônomo focado em automações, IA e sistemas web.",
  authors: [{ name: "Fabio Brizotti", url: baseUrl }],
  creator: "Fabio Brizotti",
  publisher: "Fabio Brizotti",
  alternates: {
    canonical: baseUrl,
    languages: {
      "pt-BR": baseUrl,
      "x-default": baseUrl,
    },
    types: {
      "application/rss+xml": `${baseUrl}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: baseUrl,
    title: "Fabio Brizotti | Desenvolvedor Autônomo & IA",
    description: "Portfólio de Fabio Brizotti: Desenvolvedor Autônomo focado em automações, IA e sistemas web.",
    siteName: "Fabio Brizotti",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabio Brizotti | Desenvolvedor Autônomo & IA",
    description: "Portfólio de Fabio Brizotti: Desenvolvedor Autônomo focado em automações, IA e sistemas web.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: [
      "zgtuckQnwXfJg3u7HpQdnOFRKnPWvJKI-EZaGwkDPac",
      "R8CwfbhssxGCNOdX9iQN2Wkcn-lKtRKjZIDgA1qH2GM",
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: "Fabio Brizotti",
      url: baseUrl,
      image: `${baseUrl}/opengraph-image`,
      jobTitle: "Desenvolvedor Autônomo & IA",
      description: "Desenvolvedor Autônomo focado em automações, IA e sistemas web.",
      sameAs: [
        "https://github.com/fabiobrizotti",
        "https://linkedin.com/in/fabiobrizotti",
      ],
      knowsAbout: [
        "Autonomous Software Development",
        "Artificial Intelligence",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "Automações",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Fabio Brizotti - Portfólio",
      publisher: {
        "@id": `${baseUrl}/#person`,
      },
      inLanguage: "pt-BR",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={cn(geist.variable, "font-sans")}>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        {children}
        <ConsentBanner />
        <SpeedInsights />
      </body>
    </html>
  );
}
