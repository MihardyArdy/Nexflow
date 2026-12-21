import { SITE_URL, WA_NUMBER } from "./constants";
import { FAQS } from "./content";

/** Organization rich-result data for Google. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Alurnova",
  url: SITE_URL,
  logo: `${SITE_URL}/alurnova-logo-512.webp`,
  slogan: "Asisten AI untuk kerja harian tim",
  description:
    "Alurnova menyediakan AI Agent WhatsApp dan otomasi sesuai kebutuhan UMKM, seperti pencarian katalog, rekap stok, dan draf penawaran.",
  email: "nexflow.hq@gmail.com",
  areaServed: "Indonesia",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: `+${WA_NUMBER}`,
    availableLanguage: ["id"],
  },
  sameAs: ["https://instagram.com/nexflow.ai_automation"],
};

/** Service + offer catalog so Google can surface the packages and prices. */
export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Agent WhatsApp dan otomasi Alurnova",
  serviceType: "Asisten AI untuk operasional usaha",
  description:
    "Asisten katalog, rekap stok, draf penawaran, dan opsi layanan WhatsApp.",
  provider: { "@type": "Organization", name: "Alurnova", url: SITE_URL },
  areaServed: { "@type": "Country", name: "Indonesia" },
};

/** Sitelinks search/site identity. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alurnova",
  url: SITE_URL,
  inLanguage: "id-ID",
};

/** FAQ rich result — built straight from the on-page FAQ content. */
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
