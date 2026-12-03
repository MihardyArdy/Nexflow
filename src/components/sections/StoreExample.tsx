import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { time: "20.15", title: "Pembeli bertanya soal stok", text: "Saat toko sudah tutup, pelanggan menanyakan ukuran M. Asisten membalas dengan pilihan yang tersedia sesuai katalog toko." },
  { time: "20.18", title: "Pemilik tahu siapa yang perlu dibantu", text: "Pelanggan ingin memesan dua kaos dan meminta bantuan. Pemilik mendapat ringkasan percakapan untuk melanjutkan pesanan." },
  { time: "Esok pagi", title: "Tindak lanjut sudah jelas", text: "Ringkasan harian menunjukkan pesanan yang menunggu pembayaran dan percakapan yang perlu ditindaklanjuti." },
];

export function StoreExample() {
  return (
    <Section id="contoh" alt>
      <Container>
        <span id="testi" />
        <SectionHeading eyebrow="Contoh penggunaan · Toko pakaian" title="Dari pertanyaan stok sampai tindak lanjut" desc="Ilustrasi satu malam di toko yang memakai asisten WhatsApp dan ringkasan harian." />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.time} className="rounded-2xl border border-border bg-bg-2 p-6">
              <span className="font-mono text-sm text-accent">{step.time}</span>
              <h3 className="mt-4 text-xl text-fg">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
