const PILLARS = [
  {
    number: '01.',
    title: 'Satu daftar konfigurasi',
    body: 'Semua identitas tab—nama tombol, deskripsi, warna aksen, gambar, dan komponen React—disimpan dalam satu array APPS_CONFIG. Kamu tidak perlu menulis ulang kode navigasi setiap kali menambah aplikasi.',
  },
  {
    number: '02.',
    title: 'Transisi tab Framer Motion',
    body: 'Indikator tombol aktif bergerak memakai layoutId dengan pegas halus, sementara konten utama berganti lewat AnimatePresence mode="wait" menggunakan properti transform dan opacity agar tetap ringan.',
  },
  {
    number: '03.',
    title: 'Siap tautan langsung (?app=)',
    body: 'Tab yang sedang dibuka otomatis tercatat di URL seperti ?app=gummyfrog. Saat halaman dimuat ulang atau tautannya dibagikan, pengunjung langsung mendarat di aplikasi yang tepat.',
  },
];

export function ArchitectureSection() {
  return (
    <section
      id="arsitektur"
      className="border-t border-[#E5E2DC] bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">Cara Penggabungan</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#171716] md:text-4xl">
            Dua aplikasi tetap terpisah di kode, tapi menyatu di layar pengguna.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            Kamu tidak perlu menggabungkan seluruh file logika GummyJay dan GummyFrog menjadi satu
            file besar. Cukup bungkus masing-masing sebagai komponen mandiri, lalu panggil melalui
            satu shell landing page.
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#E5E2DC] pt-10 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-3">
              <p className="font-display text-sm font-semibold tabular-nums text-[#57534E]">
                {pillar.number}
              </p>
              <h3 className="text-xl font-semibold tracking-tight text-[#171716]">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#57534E]">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
