import { FormEvent, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';

interface FocusCard {
  id: string;
  title: string;
  done: boolean;
}

const INITIAL_CARDS: FocusCard[] = [
  { id: 'c1', title: 'Rapikan komponen header bersama', done: true },
  { id: 'c2', title: 'Impor halaman utama GummyFrog', done: false },
  { id: 'c3', title: 'Uji transisi di layar ponsel', done: false },
];

export function GummyFrogApp() {
  const [cards, setCards] = useState<FocusCard[]>(INITIAL_CARDS);
  const [newTitle, setNewTitle] = useState('');
  const [error, setError] = useState('');

  const completedCount = cards.filter((card) => card.done).length;

  const toggleCard = (id: string) => {
    setCards((prev) =>
      prev.map((card) => (card.id === id ? { ...card, done: !card.done } : card)),
    );
  };

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setError('Tulis judul kartu terlebih dahulu.');
      return;
    }
    setCards((prev) => [
      { id: `c-${Date.now()}`, title: trimmed, done: false },
      ...prev,
    ]);
    setNewTitle('');
    setError('');
  };

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Contoh Modul Interaktif</p>
            <h3 className="mt-0.5 text-lg font-semibold text-[#171716]">
              Daftar Kartu GummyFrog
            </h3>
          </div>
          <span className="tabular-nums text-xs font-medium text-[#146C43] whitespace-nowrap shrink-0">
            {completedCount}/{cards.length} selesai
          </span>
        </div>

        <form onSubmit={handleAdd} className="space-y-2" noValidate>
          <label htmlFor="frog-card-input" className="sr-only">
            Tambah kartu baru ke GummyFrog
          </label>
          <div className="flex gap-2">
            <input
              id="frog-card-input"
              type="text"
              value={newTitle}
              onChange={(e) => {
                setNewTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="Tambah catatan cepat..."
              className="min-w-0 flex-1 rounded-lg border border-[#E5E2DC] bg-[#F5F4F0]/60 px-3 py-2 text-sm text-[#171716] placeholder:text-[#78716C] focus:border-[#146C43] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#146C43] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#115E3A] whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah
            </button>
          </div>
          {error && (
            <p role="alert" className="text-xs font-medium text-[#B91C1C]">
              {error}
            </p>
          )}
        </form>

        <ul className="divide-y divide-[#E5E2DC]" aria-label="Daftar kartu fokus GummyFrog">
          {cards.length === 0 ? (
            <li className="py-6 text-center text-sm text-[#57534E]">
              Belum ada kartu. Tambahkan satu catatan di atas.
            </li>
          ) : (
            cards.map((card) => (
              <li
                key={card.id}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={card.done}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      card.done
                        ? 'border-[#146C43] bg-[#146C43] text-white'
                        : 'border-[#C8C4BC] bg-white'
                    }`}
                  >
                    {card.done && <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />}
                  </span>
                  <span
                    className={`truncate text-sm ${
                      card.done
                        ? 'text-[#78716C] line-through'
                        : 'font-medium text-[#171716]'
                    }`}
                  >
                    {card.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeCard(card.id)}
                  aria-label={`Hapus kartu '${card.title}'`}
                  className="shrink-0 rounded p-1.5 text-[#78716C] transition-colors hover:bg-[#F5F4F0] hover:text-[#171716]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      <p className="border-t border-[#E5E2DC] pt-4 text-xs text-[#57534E]">
        Catatan: kamu bisa langsung mengganti isi komponen ini dengan aplikasi React aslimu di{' '}
        <code className="font-mono text-[#171716]">src/components/apps/GummyFrogApp.tsx</code>.
      </p>
    </div>
  );
}
