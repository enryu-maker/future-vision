import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "../../styles.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/data/contact";
import { DEFAULT_DESCRIPTION } from "@/data/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
});

// Italics only appear further down the page, so they are not preloaded.
const cormorantItalic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: "italic",
  preload: false,
  variable: "--font-serif-italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Dubai, UAE`,
    template: `%s | ${SITE.shortName}`,
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: `${SITE.name} — Dubai, UAE`,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    siteName: SITE.name,
    url: SITE.url,
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Dubai, UAE`,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "Event Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AE" className={`${inter.variable} ${cormorant.variable} ${cormorantItalic.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground min-h-screen flex flex-col" suppressHydrationWarning>
        <GoogleAnalytics />
        <StructuredData />
        <SiteNav />
        <main className="flex-grow">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
