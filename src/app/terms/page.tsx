import { OFFER } from "@/lib/content";
import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Syarat & Ketentuan — Alurnova",
  description:
    "Syarat penggunaan layanan otomatisasi WhatsApp Alurnova untuk UMKM.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      updated="15 Juni 2026"
      intro="Dengan menggunakan layanan Alurnova, kamu menyetujui syarat dan ketentuan berikut."
      sections={[
        {
          heading: "Layanan",
          body: [
            "Alurnova menyediakan layanan AI WhatsApp Assistant dan otomatisasi terkait untuk UMKM. Cakupan fitur mengikuti paket yang kamu pilih.",
          ],
        },
        {
          heading: "Langganan & Pembayaran",
          body: [
            "AI Agent WhatsApp ditagih bulanan. Biaya otomasi khusus mengikuti penawaran yang disepakati.",
            "Jika harga berubah, pelanggan aktif akan diberi tahu sebelum perubahan berlaku.",
          ],
        },
        {
          heading: "Demo Web",
          body: [
            OFFER.demo,
          ],
        },
        {
          heading: "Pembatalan",
          body: [
            "Tidak ada kontrak jangka panjang. Kamu dapat membatalkan kapan saja dengan pemberitahuan 30 hari sebelumnya.",
          ],
        },
        {
          heading: "Batasan Tanggung Jawab",
          body: [
            "Alurnova berupaya menjaga layanan berjalan andal, namun tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari gangguan layanan pihak ketiga (mis. WhatsApp atau platform marketplace).",
          ],
        },
        {
          heading: "Kontak",
          body: [
            "Pertanyaan tentang syarat ini? Hubungi halo@alurnova.biz.id atau via WhatsApp.",
          ],
        },
      ]}
    />
  );
}
