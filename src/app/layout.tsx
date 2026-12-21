import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { organizationSchema, websiteSchema } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/constants";

const bricolage = localFont({ src: "./fonts/bricolage.woff2", variable: "--font-bricolage", weight: "600 800", display: "swap" });
const jakarta = localFont({ src: "./fonts/jakarta.woff2", variable: "--font-jakarta", weight: "400 700", display: "swap" });
const instrument = localFont({ src: "./fonts/instrument.woff2", variable: "--font-instrument-serif", style: "italic", display: "swap" });
const mono = localFont({ src: "./fonts/mono.woff2", variable: "--font-mono", weight: "400 700", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alurnova — Otomatisasi UMKM",
  description:
    "Alurnova menyediakan AI Agent WhatsApp dan otomasi sesuai kebutuhan UMKM, seperti pencarian katalog, rekap stok, dan draf penawaran.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alurnova — Otomatisasi UMKM",
    description:
      "Alurnova menyediakan AI Agent WhatsApp dan otomasi sesuai kebutuhan UMKM, seperti pencarian katalog, rekap stok, dan draf penawaran.",
    type: "website",
    locale: "id_ID",
    siteName: "Alurnova",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Alurnova — Otomatisasi UMKM",
    description:
      "Alurnova menyediakan AI Agent WhatsApp dan otomasi sesuai kebutuhan UMKM, seperti pencarian katalog, rekap stok, dan draf penawaran.",
  },
  appleWebApp: {
    capable: true,
    title: "Alurnova",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body
        className={`${bricolage.variable} ${jakarta.variable} ${instrument.variable} ${mono.variable} font-body`}
      >
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black focus:shadow-glow"
        >
          Lewati ke konten
        </a>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
