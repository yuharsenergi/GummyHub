interface TopBarProps {
  onNavigateToGuide: () => void;
}

export function TopBar({ onNavigateToGuide }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#F5F4F0]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#beranda"
          className="font-display text-lg font-bold tracking-tight text-[#171716] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171716]"
        >
          GummyHub
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-[#57534E] md:flex"
        >
          <a
            href="#showcase"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#171716] hover:underline underline-offset-4"
          >
            Showcase
          </a>
          <a
            href="#arsitektur"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#171716] hover:underline underline-offset-4"
          >
            Arsitektur
          </a>
          <a
            href="#panduan"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#171716] hover:underline underline-offset-4"
          >
            Panduan
          </a>
          <a
            href="#ringkasan"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#171716] hover:underline underline-offset-4"
          >
            Ringkasan
          </a>
        </nav>

        <button
          type="button"
          onClick={onNavigateToGuide}
          className="shrink-0 whitespace-nowrap rounded-lg bg-[#171716] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2F2F2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171716]"
        >
          Buka Panduan
        </button>
      </div>
    </header>
  );
}
