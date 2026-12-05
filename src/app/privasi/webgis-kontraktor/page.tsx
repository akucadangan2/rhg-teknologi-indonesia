import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi WebGIS Kontraktor | PT RHG Teknologi Indonesia',
  description: 'Kebijakan privasi aplikasi Android WebGIS Kontraktor oleh PT RHG Teknologi Indonesia.',
  robots: { index: true, follow: true },
};

interface Section {
  h: string;
  p?: string[];
  li?: string[];
  after?: string[];
}

const UPDATED = '27 November 2026';
const EMAIL = 'info@rhgteknologiindonesia.id';

const SECTIONS: Section[] = [
  {
    h: '1. Tentang aplikasi',
    p: [
      'WebGIS Kontraktor adalah aplikasi Android, beserta situs web pendampingnya, untuk pemetaan dan pengelolaan pekerjaan lapangan kontraktor. Fiturnya mencakup peta dan layer data spasial, survei lapangan, laporan, dan dokumen proyek.',
      'Aplikasi ini dipakai oleh pengguna yang akunnya dibuat oleh administrator organisasi (kontraktor). Aplikasi tidak menyediakan pendaftaran akun untuk umum.',
    ],
  },
  {
    h: '2. Data yang kami proses',
    li: [
      'Data akun: nama, alamat email, peran pengguna, dan status akun. Data ini dibuat oleh administrator organisasi Anda.',
      'Lokasi: lokasi perangkat yang akurat (GPS) untuk menampilkan posisi Anda di peta dan survei lapangan. Saat Anda memulai perekaman jejak, lokasi tetap direkam ketika layar mati atau aplikasi berada di latar, selama perekaman berjalan dan penanda perekaman aktif tampil (notifikasi di Android, indikator lokasi di iPhone). Perekaman berhenti saat Anda menghentikannya. Selama perekaman, posisi Anda juga tampil di peta tim kepada anggota organisasi yang berwenang melihatnya.',
      'Data yang Anda masukkan: data spasial (titik, garis, poligon) beserta atributnya, hasil survei, laporan lapangan, catatan, rekaman suara, serta foto dan dokumen yang Anda unggah.',
      'Data teknis dasar: token notifikasi perangkat dan alamat IP pada permintaan ke server, yang diperlukan agar layanan dan notifikasi berjalan.',
    ],
  },
  {
    h: '3. Tujuan penggunaan data',
    li: [
      'Mengautentikasi pengguna dan mengatur hak akses sesuai peran.',
      'Menyediakan fitur peta, survei, laporan, dan dokumen, serta menyinkronkan data antara aplikasi dan situs web.',
      'Mengirim notifikasi yang berkaitan dengan pekerjaan Anda.',
      'Menjaga keamanan layanan dan mencegah penyalahgunaan.',
      'Memberikan dukungan teknis kepada pengguna.',
    ],
  },
  {
    h: '4. Pembagian data',
    p: ['Kami tidak menjual data pribadi dan tidak memakainya untuk iklan.'],
    li: [
      'Organisasi Anda: data proyek adalah milik organisasi kontraktor pengguna aplikasi. Administrator dan pengguna lain dalam organisasi yang sama dapat melihat data sesuai peran masing-masing.',
      'Supabase: penyedia basis data, autentikasi, dan penyimpanan berkas yang dipakai aplikasi.',
      'Mapbox: penyedia peta dasar. Permintaan peta memuat area peta yang sedang ditampilkan dan alamat IP perangkat.',
      'Google Firebase Cloud Messaging: penyedia pengiriman notifikasi ke perangkat.',
      'Penyedia layanan di atas memproses data atas nama kami sesuai ketentuan masing-masing. Data juga dapat kami berikan bila diwajibkan oleh hukum atau permintaan resmi dari pihak berwenang.',
    ],
  },
  {
    h: '5. Penyimpanan dan keamanan',
    p: [
      'Data dikirim melalui koneksi terenkripsi (HTTPS) dan disimpan pada server penyedia layanan cloud, yang dapat berada di luar Indonesia. Akses ke data dibatasi berdasarkan peran pengguna.',
      'Tidak ada sistem yang sepenuhnya bebas risiko. Kami berupaya menjaga keamanan data, dan Anda diminta menjaga kerahasiaan kata sandi akun.',
    ],
  },
  {
    h: '6. Lama penyimpanan',
    p: [
      'Data disimpan selama akun aktif atau selama organisasi Anda memakai layanan. Setelah itu data dihapus dalam waktu yang wajar atas permintaan atau instruksi organisasi, kecuali hukum mewajibkan data disimpan lebih lama.',
    ],
  },
  {
    h: '7. Hak Anda dan penghapusan data',
    p: [
      'Anda dapat meminta akses, perbaikan, atau penghapusan akun dan data pribadi Anda. Hubungi administrator organisasi Anda, atau kirim email ke ' + EMAIL + ' dengan menyebut alamat email akun dan jenis permintaan.',
      'Data proyek yang dimiliki bersama oleh organisasi dapat memerlukan persetujuan organisasi pemilik data sebelum dihapus. Izin lokasi dapat dicabut kapan saja melalui pengaturan Android atau iPhone. Fitur yang memerlukan lokasi tidak akan berfungsi tanpa izin tersebut.',
    ],
  },
  {
    h: '8. Izin pada perangkat',
    li: [
      'Lokasi: untuk posisi di peta, survei, dan perekaman jejak. Perekaman jejak yang dimulai pengguna tetap berjalan di latar dengan penanda aktif (notifikasi tetap di Android, indikator lokasi di iPhone).',
      'Internet: untuk mengakses data dan peta.',
      'Kamera, foto, dan berkas: hanya bila Anda melampirkan foto atau dokumen.',
      'Mikrofon: hanya bila Anda merekam catatan suara.', 'Notifikasi: untuk menampilkan pemberitahuan pekerjaan.',
    ],
  },
  {
    h: '9. Anak-anak',
    p: ['Aplikasi ini tidak ditujukan untuk anak di bawah 18 tahun. Akun dibuat oleh administrator organisasi untuk pegawai atau mitra kerja.'],
  },
  {
    h: '10. Perubahan kebijakan',
    p: ['Kebijakan ini dapat diperbarui. Versi terbaru selalu ditampilkan di halaman ini beserta tanggal berlakunya.'],
  },
  {
    h: '11. Kontak',
    p: ['PT RHG Teknologi Indonesia', 'Menara The Plaza, Jl. M.H. Thamrin No.28-30, Menteng, Jakarta Pusat 10350', 'Email: ' + EMAIL],
  },
];

export default function PrivasiWebGisKontraktor() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-3xl font-semibold">Kebijakan Privasi WebGIS Kontraktor</h1>
      <p className="mt-2 text-sm opacity-70">Berlaku sejak {UPDATED}. Pengembang: PT RHG Teknologi Indonesia.</p>
      <p className="mt-6 leading-relaxed">
        Halaman ini menjelaskan data apa yang diproses aplikasi WebGIS Kontraktor, untuk apa data itu dipakai, dan bagaimana Anda dapat mengelolanya.
      </p>
      {SECTIONS.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-semibold">{s.h}</h2>
          {s.p?.map((t) => (
            <p key={t} className="mt-2 leading-relaxed">
              {t}
            </p>
          ))}
          {s.li && (
            <ul className="mt-2 list-disc space-y-1 pl-6 leading-relaxed">
              {s.li.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          {s.after?.map((t) => (
            <p key={t} className="mt-2 leading-relaxed">
              {t}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}
