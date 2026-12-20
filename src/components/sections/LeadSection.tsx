import { Clock, ShieldCheck, Zap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { LeadForm } from "./LeadForm";

const POINTS = [
  { icon: Zap, text: "Pilih satu pekerjaan yang ingin dipercepat." },
  { icon: Clock, text: "Sebutkan aplikasi yang sudah digunakan tim." },
  { icon: ShieldCheck, text: "Data contoh cukup untuk diskusi awal." },
];

export function LeadSection() {
  return (
    <Section id="demo">
      <Container>
        <SectionHeading
          eyebrow="Kontak"
          title={
            <>
              Konsultasi{" "}
              <span className="font-instrument font-normal italic text-gradient">
                gratis
              </span>
            </>
          }
          desc="Isi formulir untuk dihubungi via WhatsApp, atau kirim kebutuhanmu ke nexflow.hq@gmail.com."
        />
        <div className="mx-auto grid max-w-4xl items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <ul className="flex flex-col gap-4">
              {POINTS.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.text} className="flex items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Icon size={16} />
                    </div>
                    <span className="pt-1.5 text-[14px] leading-relaxed text-fg-muted">
                      {p.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <Card hover={false} className="bg-bg-3/60">
              <LeadForm />
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
