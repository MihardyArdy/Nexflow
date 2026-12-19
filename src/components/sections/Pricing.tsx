import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClass } from "@/components/ui/Button";
import { OFFER } from "@/lib/content";

export function Pricing() {
  const { whatsapp, custom } = OFFER;
  return (
    <Section id="harga">
      <Container>
        <SectionHeading eyebrow="Harga" title="Paket AI Agent WhatsApp" desc={OFFER.demo} />
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-[1.3fr_1fr]">
          <article className="flex flex-col rounded-2xl border border-accent/40 bg-bg-3 p-6 sm:p-8">
            <h3 className="text-2xl">{whatsapp.name}</h3>
            <p className="mt-3 text-3xl font-bold">
              {whatsapp.monthly}<span className="text-base font-medium text-fg-muted">/bulan</span>
            </p>
            <p className="mb-6 mt-4 leading-relaxed text-fg-muted">{whatsapp.description}</p>
            <a href="#demo" className={buttonClass({ variant: "primary", className: "mt-auto self-start" })}>
              Konsultasi gratis
            </a>
          </article>
          <article className="flex flex-col rounded-2xl border border-border bg-bg-3 p-6 sm:p-8">
            <h3 className="text-2xl">{custom.name}</h3>
            <p className="mb-6 mt-4 leading-relaxed text-fg-muted">{custom.description}</p>
            <a href="#demo" className={buttonClass({ variant: "primary", className: "mt-auto self-start" })}>
              Minta estimasi
            </a>
          </article>
        </div>
      </Container>
    </Section>
  );
}

