import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Kebijakan Privasi — RHG Teknologi Indonesia" },
  description: "Kebijakan privasi website PT RHG Teknologi Indonesia.",
  alternates: { canonical: "https://www.rhgteknologiindonesia.id/privacy" },
};

const sections = [
  { title: "Data yang kami terima", body: "Data yang Anda isi di formulir kontak: nama, perusahaan atau institusi, email atau nomor WhatsApp, kategori kebutuhan, estimasi anggaran, target waktu, dan uraian proyek. Kami juga menerima data yang Anda kirim lewat email." },
  { title: "Penggunaan data", body: "Data digunakan untuk memahami kebutuhan Anda, menghubungi Anda kembali, dan menyusun penawaran. Kami tidak menjual data Anda." },
  { title: "Penyimpanan dan pihak ketiga", body: "Website ini memakai layanan pihak ketiga untuk hosting, basis data, dan email. Data dapat diproses oleh layanan tersebut sebatas untuk menjalankan website dan komunikasi." },
  { title: "Hak Anda", body: "Anda dapat meminta akses, perbaikan, atau penghapusan data Anda melalui info@rhgteknologiindonesia.id." },
  { title: "Perubahan kebijakan", body: "Kebijakan ini dapat diperbarui. Versi terbaru ditampilkan di halaman ini." },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
      <h1 className="text-3xl font-bold text-ink">Kebijakan Privasi</h1>
      <p className="mt-3 text-sm text-ink/60">PT RHG Teknologi Indonesia. Diperbarui 17 Desember 2026.</p>
      {sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-xl font-semibold text-ink">{s.title}</h2>
          <p className="mt-3 leading-7 text-ink/70">{s.body}</p>
        </section>
      ))}
    </div>
  );
}