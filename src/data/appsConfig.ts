export interface AppConfigItem {
  /** ID unik aplikasi */
  id: string;
  /** Nama yang tampil di tengah kotak */
  label: string;
  /**
   * EDIT DI SINI untuk mengubah deskripsi singkat yang muncul saat mouse di-hover
   */
  description: string;
  /**
   * URL tujuan redirect saat kotak diklik.
   * Contoh subpath (1 server/Nginx): '/gummyjay/'
   * Contoh IP/port intranet: 'http://10.10.0.15:5174'
   * Contoh subdomain: 'https://gummyjay.kantor.local'
   */
  url: string;
  /** Warna aksen saat hover pada mode terang */
  accentHex: string;
  /** Warna aksen saat hover pada mode gelap (lebih cerah agar kontras terjaga) */
  accentDarkHex: string;
  /** Opsional: set true jika ingin membuka aplikasi di tab baru */
  openInNewTab?: boolean;
  /**
   * Set `false` jika aplikasi belum di-deploy / belum aktif.
   * Saat diklik, akan otomatis menampilkan halaman "Oops, the bread is not cooked yet."
   */
  deployed?: boolean;
}

/**
 * Sumber utama daftar tombol aplikasi departemen.
 * - Ubah teks hover: edit properti `description`.
 * - Ubah alamat aplikasi: edit properti `url`.
 * - Tandai belum aktif: set `deployed: false`.
 * - Tambah aplikasi baru: tambahkan 1 objek baru di dalam array ini.
 */
export const APPS_CONFIG: AppConfigItem[] = [
  {
    id: 'gummyjay',
    label: 'GummyJay',
    description: 'Editor JSON dengan tab dan simpan sesi terakhir',
    url: '/gummyjay/',
    accentHex: '#1D4ED8',
    accentDarkHex: '#60A5FA',
    deployed: true,
  },
  {
    id: 'gummyfrog',
    label: 'GummyFrog',
    description: 'Checklist fokus dan catatan cepat tim',
    url: '/gummyfrog/',
    accentHex: '#146C43',
    accentDarkHex: '#34D399',
    deployed: true,
  },
  {
    id: 'gummystore',
    label: 'GummyStore',
    description: 'Katalog dan permintaan aset departemen',
    url: '/gummystore/',
    accentHex: '#B45309',
    accentDarkHex: '#FBBF24',
    deployed: false,
  },
  {
    id: 'gummyant',
    label: 'GummyAnt',
    description: 'Pelacak tugas rutin dan otomasi ringan',
    url: '/gummyant/',
    accentHex: '#334155',
    accentDarkHex: '#CBD5E1',
    deployed: false,
  },
  {
    id: 'gummymark',
    label: 'GummyMark',
    description: 'Simpan dokumen dan penanda referensi',
    url: '/gummymark/',
    accentHex: '#BE123C',
    accentDarkHex: '#FB7185',
    deployed: false,
  },
  {
    id: 'gummybat',
    label: 'GummyBat',
    description: 'Monitoring jadwal shift dan laporan singkat',
    url: '/gummybat/',
    accentHex: '#0F766E',
    accentDarkHex: '#2DD4BF',
    deployed: false,
  },
];
