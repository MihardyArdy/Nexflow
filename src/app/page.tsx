import { JsonLd } from "@/components/JsonLd";
import { faqSchema, serviceSchema } from "@/lib/jsonld";
import { Nav } from "@/components/sections/Nav";
import { CatalogDemo } from "@/components/sections/CatalogDemo";
import { ChatMockup } from "@/components/sections/ChatMockup";
import { Brands } from "@/components/sections/Brands";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { LeadSection } from "@/components/sections/LeadSection";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";
import { MessageCircle, Boxes, Files, ArrowDownRight } from "lucide-react";

const services = [
  { icon: MessageCircle, title: "Naya WhatsApp", audience: "Produk pertama Nexflow", text: "Pelanggan chat ke WhatsApp toko seperti biasa. Naya menjawab dengan katalog dan informasi yang disiapkan tokomu." },
  { icon: Boxes, title: "Pencarian katalog dan rekap stok", audience: "Toko dan reseller", text: "Cari produk lewat web dan lihat stok berdasarkan data terakhir yang tersedia. Sinkronisasi marketplace dan integrasi khusus dibahas saat konsultasi." },
  { icon: Files, title: "Draf penawaran", audience: "Percetakan & vendor", text: "Ubah rincian pesanan menjadi draf berdasarkan daftar harga usaha. Admin memeriksa jumlah, harga, dan detail pesanan sebelum mengirim." },
];

export default function Home() {
  return <>
    <JsonLd data={faqSchema}/><JsonLd data={serviceSchema}/><Nav/>
    <main id="top">
      <section className="bg-[#f5f5e9] text-[#153b2c]">
        <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.06fr_1fr] lg:gap-16 lg:py-24">
          <div><p className="mb-5 text-sm font-semibold tracking-wide">Naya dari Nexflow</p>
            <h1 className="max-w-xl text-[clamp(2.75rem,5.8vw,5rem)] leading-[1.04]">Chat toko tetap terbalas <em className="font-instrument font-normal text-[#347653]">meski sudah tutup.</em></h1>
            <p className="my-6 max-w-lg text-lg leading-relaxed">Naya menjawab pertanyaan pelanggan langsung di WhatsApp toko, mulai dari harga, ukuran, sampai cara pesan, sesuai katalog dan informasi yang kamu berikan.</p>
            <div className="flex flex-wrap items-center gap-5"><a href="#contoh-chat" className="rounded-full bg-[#174f39] px-5 py-3 font-bold text-white transition-colors hover:bg-[#236445]">Coba demo chat</a><a href="#demo" className="inline-flex items-center gap-2 font-bold underline underline-offset-4">Konsultasi gratis <ArrowDownRight size={16}/></a></div>
          </div><ChatMockup />
        </Container>
      </section>
      <Brands />
      <section id="layanan" className="bg-[#102e23]"><Container className="py-16 lg:py-24"><h2 className="text-display-3 text-white">Layanan Nexflow</h2>
        <div className="mt-9 grid gap-6 md:grid-cols-3">{services.map(({icon: Icon, title, audience, text}, i) => <article id={`layanan-0${i+1}`} key={title} className="border-t border-[#49705a] pt-5"><Icon size={24} className="mb-5 text-[#b2dba5]" /><p className="text-xs font-bold text-[#b2dba5]">{audience}</p><h3 className="my-2 text-2xl text-white">{title}</h3><p className="leading-relaxed text-[#d2dfd6]">{text}</p></article>)}</div>
        <div className="mt-12 grid items-start gap-6 border-t border-[#49705a] pt-8 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="text-2xl text-white">Coba cek stok barang</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-[#d2dfd6]">
              Pilih “Stok menipis” untuk melihat barang yang perlu dipesan lagi.
            </p>
          </div>
          <CatalogDemo />
        </div>
      </Container></section>
      <section id="cara" className="bg-[#e8efdf] text-[#183d30]"><Container className="grid gap-8 py-16 md:grid-cols-2"><h2 className="max-w-sm text-display-3">Mulai dari satu pekerjaan rutin.</h2><ol className="list-decimal space-y-4 pl-6 leading-relaxed"><li><strong>Pilih tugasnya.</strong> Tunjukkan contoh katalog, rekap, atau penawaran yang biasa dibuat tim.</li><li><strong>Uji hasilnya.</strong> Coba alurnya dengan data contoh. Admin menilai apakah hasilnya cukup akurat dan membantu.</li><li><strong>Tentukan aksesnya.</strong> Pilih file, aplikasi, dan tindakan yang boleh dijalankan Naya. Integrasi disepakati saat konsultasi.</li></ol></Container></section>
      <Pricing/><FAQ/><LeadSection/>
    </main><Footer/>
  </>;
}
