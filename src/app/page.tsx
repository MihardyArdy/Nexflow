import { ScrollProgress } from "@/components/ScrollProgress";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, serviceSchema } from "@/lib/jsonld";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Brands } from "@/components/sections/Brands";
import { Services } from "@/components/sections/Services";
import { Comparison } from "@/components/sections/Comparison";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StoreExample } from "@/components/sections/StoreExample";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { Pricing } from "@/components/sections/Pricing";
import { Guarantee } from "@/components/sections/Guarantee";
import { FAQ } from "@/components/sections/FAQ";
import { LeadSection } from "@/components/sections/LeadSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />
      <ScrollProgress />
      <Nav />
      <main id="top">
        <Hero />
        <Stats />
        <Brands />
        <StoreExample />
        <Services />
        <Comparison />
        <HowItWorks />
        <RoiCalculator />
        <Pricing />
        <Guarantee />
        <FAQ />
        <LeadSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
