import type { ComponentType } from 'react';
import { GummyJayApp } from '../components/apps/GummyJayApp';
import { GummyFrogApp } from '../components/apps/GummyFrogApp';
import { PlaceholderApp } from '../components/apps/PlaceholderApp';

export interface AppConfigItem {
  id: string;
  label: string;
  /**
   * EDIT DI SINI untuk mengubah teks yang muncul saat mouse di-hover
   */
  description: string;
  accentHex: string;
  component: ComponentType<{ app: AppConfigItem }>;
}

/**
 * Daftar semua aplikasi di landing page.
 * - Untuk mengubah teks hover: edit properti `description` pada masing-masing objek.
 * - Untuk menambah aplikasi baru: tambahkan 1 objek baru di array ini.
 */
export const APPS_CONFIG: AppConfigItem[] = [
  {
    id: 'gummyjay',
    label: 'GummyJay',
    description: 'Alat bantu JSON & preset kerja harian',
    accentHex: '#1D4ED8',
    component: GummyJayApp,
  },
  {
    id: 'gummyfrog',
    label: 'GummyFrog',
    description: 'Checklist fokus dan catatan cepat tim',
    accentHex: '#146C43',
    component: GummyFrogApp,
  },
  {
    id: 'gummystore',
    label: 'GummyStore',
    description: 'Katalog dan permintaan aset departemen',
    accentHex: '#B45309',
    component: PlaceholderApp,
  },
  {
    id: 'gummyant',
    label: 'GummyAnt',
    description: 'Pelacak tugas rutin dan otomasi ringan',
    accentHex: '#334155',
    component: PlaceholderApp,
  },
  {
    id: 'gummymark',
    label: 'GummyMark',
    description: 'Simpan dokumen dan penanda referensi',
    accentHex: '#BE123C',
    component: PlaceholderApp,
  },
  {
    id: 'gummybat',
    label: 'GummyBat',
    description: 'Monitoring jadwal shift dan laporan singkat',
    accentHex: '#0F766E',
    component: PlaceholderApp,
  },
];
