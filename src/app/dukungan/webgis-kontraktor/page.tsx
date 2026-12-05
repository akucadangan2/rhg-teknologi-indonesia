import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Dukungan WebGIS Kontraktor | PT RHG Teknologi Indonesia',
  description: 'Bantuan penggunaan aplikasi WebGIS Kontraktor: kontak, pertanyaan umum, izin lokasi, dan permintaan penghapusan data.',
};

const EMAIL = 'info@rhgteknologiindonesia.id';

export default function DukunganWebGisKontraktor() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold">Dukungan WebGIS Kontraktor</h1>
      <p className="mt-3 opacity-80">
        Halaman bantuan untuk aplikasi WebGIS Kontraktor (iPhone dan Android) dan versi webnya.
        Aplikasi dikembangkan oleh PT RHG Teknologi Indonesia.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Hubungi kami</h2>
      <p className="mt-2">
        Kirim email ke{' '}
        <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        . Sertakan hal berikut agar masalah lebih cepat diperiksa:
      </p>
      <ul className="mt-2 list-disc pl-6">
        <li>Nama organisasi dan email akun yang dipakai.</li>
        <li>Jenis perangkat dan versi iOS atau Android.</li>
        <li>Penjelasan singkat masalah dan langkah yang dilakukan sebelum masalah muncul.</li>
        <li>Tangkapan layar, jika ada.</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Akun dan masuk</h2>
      <p className="mt-2">
        Akun dibuat oleh admin organisasi Anda. Aplikasi tidak menyediakan pendaftaran mandiri.
        Jika Anda belum punya akun atau lupa kata sandi, hubungi admin organisasi Anda atau kirim email kepada kami.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Izin lokasi</h2>
      <p className="mt-2">
        Di iPhone: buka Pengaturan, Privasi dan Keamanan, Layanan Lokasi, WebGIS Kontraktor, lalu pilih
        Saat Menggunakan Aplikasi dan aktifkan Lokasi Tepat. Di Android: buka Pengaturan, Aplikasi,
        WebGIS Kontraktor, Izin, Lokasi.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Perekaman jejak</h2>
      <p className="mt-2">
        Perekaman jejak dimulai dan dihentikan oleh Anda. Selama perekaman berjalan, lokasi tetap direkam
        saat layar mati atau aplikasi berada di latar, dan posisi Anda tampil di peta tim kepada anggota
        organisasi yang berwenang. Jika perekaman berhenti sendiri, buka aplikasi lalu mulai kembali, dan
        pastikan pengaturan hemat baterai tidak membatasi aplikasi.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Penghapusan data</h2>
      <p className="mt-2">
        Untuk meminta penghapusan akun atau data pribadi, kirim email dari alamat akun Anda atau minta
        melalui admin organisasi. Data proyek milik organisasi dikelola oleh organisasi tersebut.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Kebijakan privasi</h2>
      <p className="mt-2">
        Baca{' '}
        <Link className="underline" href="/privasi/webgis-kontraktor">kebijakan privasi WebGIS Kontraktor</Link>.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Alamat</h2>
      <p className="mt-2">
        PT RHG Teknologi Indonesia, Menara The Plaza, Jl. M.H. Thamrin No.28-30, Menteng, Jakarta Pusat 10350.
      </p>
    </main>
  );
}