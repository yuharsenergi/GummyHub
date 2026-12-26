import { useState } from 'react';
import { Bookmark, RotateCcw } from 'lucide-react';

interface Preset {
  name: string;
  fokus: number;
  ritme: number;
  ruang: number;
}

const PRESETS: Preset[] = [
  { name: 'Pagi', fokus: 72, ritme: 45, ruang: 68 },
  { name: 'Karya', fokus: 88, ritme: 62, ruang: 54 },
  { name: 'Tenang', fokus: 40, ritme: 28, ruang: 85 },
];

export function GummyJayApp() {
  const [fokus, setFokus] = useState(72);
  const [ritme, setRitme] = useState(45);
  const [ruang, setRuang] = useState(68);
  const [activePreset, setActivePreset] = useState('Pagi');
  const [savedMixes, setSavedMixes] = useState<Preset[]>([
    { name: 'Draf Awal', fokus: 64, ritme: 50, ruang: 60 },
  ]);

  const applyPreset = (preset: Preset) => {
    setFokus(preset.fokus);
    setRitme(preset.ritme);
    setRuang(preset.ruang);
    setActivePreset(preset.name);
  };

  const handleSaveSnapshot = () => {
    const label = `${activePreset} #${savedMixes.length + 1}`;
    setSavedMixes((prev) => [{ name: label, fokus, ritme, ruang }, ...prev].slice(0, 3));
  };

  const handleReset = () => {
    applyPreset(PRESETS[0]);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Contoh Modul Interaktif</p>
            <h3 className="mt-0.5 text-lg font-semibold text-[#171716]">
              Kontrol Preset GummyJay
            </h3>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Atur Ulang
          </button>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilihan preset GummyJay">
          {PRESETS.map((preset) => {
            const isSelected = activePreset === preset.name;
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#F5F4F0] text-[#57534E] hover:text-[#171716]'
                }`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <SliderRow
            id="jay-fokus"
            label="Fokus"
            value={fokus}
            onChange={(val) => {
              setFokus(val);
              setActivePreset('Kustom');
            }}
          />
          <SliderRow
            id="jay-ritme"
            label="Ritme"
            value={ritme}
            onChange={(val) => {
              setRitme(val);
              setActivePreset('Kustom');
            }}
          />
          <SliderRow
            id="jay-ruang"
            label="Ruang"
            value={ruang}
            onChange={(val) => {
              setRuang(val);
              setActivePreset('Kustom');
            }}
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E5E2DC] pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#57534E]">
            Preset tersimpan · <span className="tabular-nums">{savedMixes.length}</span>
          </span>
          <button
            type="button"
            onClick={handleSaveSnapshot}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE] whitespace-nowrap shrink-0"
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            Simpan Komposisi
          </button>
        </div>

        <ul className="divide-y divide-[#E5E2DC]" aria-label="Daftar komposisi GummyJay">
          {savedMixes.map((mix) => (
            <li key={mix.name} className="flex items-center justify-between py-2 text-xs">
              <button
                type="button"
                onClick={() => applyPreset(mix)}
                className="font-medium text-[#171716] transition-colors hover:text-[#1D4ED8]"
              >
                {mix.name}
              </button>
              <span className="tabular-nums text-[#57534E]">
                {mix.fokus} / {mix.ritme} / {mix.ruang}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function SliderRow({ id, label, value, onChange }: SliderRowProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={id} className="font-medium text-[#171716]">
          {label}
        </label>
        <span className="tabular-nums text-xs font-medium text-[#57534E]">{value}%</span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E5E2DC] accent-[#1D4ED8]"
      />
    </div>
  );
}
