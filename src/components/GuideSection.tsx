import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Plus, RotateCcw } from 'lucide-react';
import {
  ACCENT_PRESETS,
  AppDraftInput,
  generateConfigSnippet,
  validateAppDraft,
} from '../utils/appNavigation';

interface DemoTab {
  id: string;
  label: string;
  accentHex: string;
  softBgHex: string;
  shortDesc: string;
  componentName: string;
}

const BASE_DEMO_TABS: DemoTab[] = [
  {
    id: 'gummyjay',
    label: 'GummyJay',
    accentHex: '#1D4ED8',
    softBgHex: '#EFF6FF',
    shortDesc: 'Ruang eksperimen ritme & preset',
    componentName: 'GummyJayApp',
  },
  {
    id: 'gummyfrog',
    label: 'GummyFrog',
    accentHex: '#146C43',
    softBgHex: '#ECFDF5',
    shortDesc: 'Ruang kartu fokus & catatan harian',
    componentName: 'GummyFrogApp',
  },
];

const STEPS = [
  {
    step: '1',
    title: 'Buat komponen aplikasi baru',
    file: 'src/components/apps/GummyBearApp.tsx',
    desc: 'Pindahkan halaman utama aplikasi barumu ke folder apps sebagai satu komponen export biasa.',
  },
  {
    step: '2',
    title: 'Import lalu tambahkan 1 objek di APPS_CONFIG',
    file: 'src/data/appsConfig.ts',
    desc: 'Isi id, label tombol, deskripsi, warna aksen, gambar, dan nama komponen. Tombol navigasi baru akan muncul otomatis.',
  },
  {
    step: '3',
    title: 'Selesai — tidak perlu edit App.tsx',
    file: 'src/App.tsx',
    desc: 'Daftar tombol, animasi layoutId, keyboard navigasi, dan sinkronisasi URL (?app=...) membaca langsung dari APPS_CONFIG.',
  },
];

export function GuideSection() {
  const [demoTabs, setDemoTabs] = useState<DemoTab[]>(BASE_DEMO_TABS);
  const [previewActiveId, setPreviewActiveId] = useState<string>('gummyjay');
  const [draft, setDraft] = useState<AppDraftInput>({
    name: 'GummyBear',
    shortDesc: 'Pengatur catatan proyek cepat',
    accentKey: 'amber',
  });
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);

  const lastCustomTab = demoTabs.length > 2 ? demoTabs[demoTabs.length - 1] : null;
  const preset = ACCENT_PRESETS[draft.accentKey];
  const liveValidation = validateAppDraft(
    draft,
    demoTabs.map((t) => t.id),
  );

  const snippetTarget = lastCustomTab ?? {
    id: liveValidation.slug || 'gummybear',
    label: draft.name.trim() || 'GummyBear',
    shortDesc: draft.shortDesc.trim() || 'Ruang kerja tambahan',
    accentHex: preset.hex,
    softBgHex: preset.softBg,
    componentName: liveValidation.componentName || 'GummybearApp',
  };

  const snippetCode = generateConfigSnippet(snippetTarget);
  const activePreviewTab = demoTabs.find((tab) => tab.id === previewActiveId) ?? demoTabs[0];

  const handleAddToDemo = (e: FormEvent) => {
    e.preventDefault();
    const check = validateAppDraft(
      draft,
      demoTabs.map((t) => t.id),
    );
    if (!check.valid) {
      setFormError(check.error ?? 'Periksa kembali nama aplikasi.');
      return;
    }
    const accent = ACCENT_PRESETS[draft.accentKey];
    const nextTab: DemoTab = {
      id: check.slug,
      label: draft.name.trim(),
      accentHex: accent.hex,
      softBgHex: accent.softBg,
      shortDesc: draft.shortDesc.trim() || `Ruang kerja interaktif untuk ${draft.name.trim()}.`,
      componentName: check.componentName,
    };
    setDemoTabs((prev) => [...prev, nextTab]);
    setPreviewActiveId(nextTab.id);
    setDraft((prev) => ({ ...prev, name: '', shortDesc: '' }));
    setFormError('');
  };

  const handleResetDemo = () => {
    setDemoTabs(BASE_DEMO_TABS);
    setPreviewActiveId('gummyjay');
    setDraft({
      name: 'GummyBear',
      shortDesc: 'Pengatur catatan proyek cepat',
      accentKey: 'amber',
    });
    setFormError('');
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippetCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="panduan" className="border-t border-[#E5E2DC] bg-[#F5F4F0] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">Panduan Ekstensi</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#171716] md:text-4xl">
            Cara menambah tombol untuk aplikasi ke-3 dan seterusnya.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            Semua tombol di atas dihasilkan otomatis dari satu file konfigurasi. Jadi saat kamu
            punya aplikasi baru nanti, perubahan cukup dilakukan di satu tempat.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E2DC] bg-white p-6"
            >
              <div className="space-y-2.5">
                <p className="font-display text-sm font-semibold tabular-nums text-[#57534E]">
                  Langkah {item.step}
                </p>
                <h3 className="text-lg font-semibold leading-snug text-[#171716]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">{item.desc}</p>
              </div>
              <code className="block truncate rounded-lg bg-[#F5F4F0] px-3 py-2 font-mono text-xs text-[#171716]">
                {item.file}
              </code>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-8 lg:col-span-5">
            <form onSubmit={handleAddToDemo} className="space-y-5" noValidate>
              <div>
                <h3 className="text-xl font-semibold text-[#171716]">
                  Simulasi Tambah Aplikasi
                </h3>
                <p className="mt-1 text-sm text-[#57534E]">
                  Coba isi nama aplikasi baru untuk melihat kode objek yang harus kamu tempel ke{' '}
                  <code className="font-mono text-[#171716]">APPS_CONFIG</code>.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="new-app-name"
                  className="block text-sm font-medium text-[#171716]"
                >
                  Nama aplikasi baru
                </label>
                <input
                  id="new-app-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, name: e.target.value }));
                    if (formError) setFormError('');
                  }}
                  placeholder="Misalnya: GummyBear"
                  className="w-full rounded-lg border border-[#E5E2DC] bg-[#F5F4F0]/50 px-3.5 py-2.5 text-sm text-[#171716] placeholder:text-[#78716C] focus:border-[#171716] focus:bg-white focus:outline-none"
                />
                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {formError}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="new-app-desc"
                  className="block text-sm font-medium text-[#171716]"
                >
                  Deskripsi singkat
                </label>
                <input
                  id="new-app-desc"
                  type="text"
                  value={draft.shortDesc}
                  onChange={(e) => setDraft((prev) => ({ ...prev, shortDesc: e.target.value }))}
                  placeholder="Fungsi utama aplikasi dalam satu kalimat"
                  className="w-full rounded-lg border border-[#E5E2DC] bg-[#F5F4F0]/50 px-3.5 py-2.5 text-sm text-[#171716] placeholder:text-[#78716C] focus:border-[#171716] focus:bg-white focus:outline-none"
                />
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#171716]">Warna aksen tombol</legend>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(ACCENT_PRESETS) as Array<AppDraftInput['accentKey']>).map(
                    (key) => {
                      const item = ACCENT_PRESETS[key];
                      const selected = draft.accentKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, accentKey: key }))}
                          aria-pressed={selected}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            selected
                              ? 'border-[#171716] bg-[#171716] text-white'
                              : 'border-[#E5E2DC] bg-white text-[#57534E] hover:text-[#171716]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    },
                  )}
                </div>
              </fieldset>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#171716] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2F2F2C] whitespace-nowrap shrink-0"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Uji di Pratinjau
                </button>
                {demoTabs.length > 2 && (
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] px-3.5 py-2.5 text-sm font-medium text-[#57534E] transition-colors hover:text-[#171716] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-8 lg:col-span-7">
            <div className="min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="truncate font-mono text-xs text-[#57534E]">src/data/appsConfig.ts</span>
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] px-3 py-1.5 text-xs font-medium text-[#171716] transition-colors hover:bg-[#F5F4F0] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#146C43]" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Salin Kode
                    </>
                  )}
                </button>
              </div>
              <pre className="w-full overflow-x-auto rounded-xl bg-[#171716] p-4 font-mono text-xs leading-relaxed text-[#F5F4F0]">
                <code>{snippetCode}</code>
              </pre>
            </div>

            <div className="space-y-4 border-t border-[#E5E2DC] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#57534E]">
                  Pratinjau navigasi · <span className="tabular-nums">{demoTabs.length}</span>{' '}
                  tombol
                </p>
                <div
                  className="flex flex-wrap gap-1 rounded-xl bg-[#F5F4F0] p-1"
                  role="tablist"
                  aria-label="Pratinjau tombol navigasi dinamis"
                >
                  {demoTabs.map((tab) => {
                    const isActive = tab.id === activePreviewTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setPreviewActiveId(tab.id)}
                        className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isActive ? 'text-white' : 'text-[#57534E] hover:text-[#171716]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="preview-app-indicator"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg"
                            style={{ backgroundColor: tab.accentHex }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#F5F4F0]/50 px-4 py-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreviewTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#171716]">
                        {activePreviewTab.label}
                      </p>
                      <p className="text-xs text-[#57534E]">{activePreviewTab.shortDesc}</p>
                    </div>
                    <code className="font-mono text-xs text-[#57534E] whitespace-nowrap shrink-0">
                      ?app={activePreviewTab.id}
                    </code>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
