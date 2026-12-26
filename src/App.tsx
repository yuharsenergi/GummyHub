import { type CSSProperties, type MouseEvent, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { APPS_CONFIG, type AppConfigItem } from './data/appsConfig';
import {
  getNextTheme,
  resolveInitialTheme,
  sanitizeAppHref,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/theme';

interface AppTileProps {
  app: AppConfigItem;
  theme: ThemeMode;
  index: number;
}

function AppTile({ app, theme, index }: AppTileProps) {
  const accentColor = theme === 'dark' ? app.accentDarkHex : app.accentHex;
  const href = sanitizeAppHref(app.url);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <motion.a
      href={href}
      target={app.openInNewTab ? '_blank' : undefined}
      rel={app.openInNewTab ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.34,
        delay: index * 0.045,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ '--tile-accent': accentColor } as CSSProperties}
      aria-label={`${app.label} — ${app.description}`}
      className="app-tile flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl p-5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
    >
      <span
        aria-hidden="true"
        className="app-tile-arrow pointer-events-none absolute right-3.5 top-3.5"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
      </span>

      <span className="app-tile-label relative z-10 font-display text-base font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap sm:text-lg">
        {app.label}
      </span>

      <span className="app-tile-desc pointer-events-none absolute inset-x-4 bottom-5 z-10 line-clamp-2 text-xs leading-snug text-[var(--ink-muted)] sm:text-[13px]">
        {app.description}
      </span>
    </motion.a>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return resolveInitialTheme(saved, prefersDark);
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-[var(--ink)]">
        <button
          type="button"
          onClick={handleToggleTheme}
          aria-label={theme === 'dark' ? 'Ubah ke tema terang' : 'Ubah ke tema gelap'}
          title={theme === 'dark' ? 'Tema terang' : 'Tema gelap'}
          className="theme-toggle fixed right-5 top-5 z-30 flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
        >
          {theme === 'dark' ? (
            <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <h1 className="font-display text-2xl font-semibold leading-[1.12] tracking-tight text-[var(--ink)] sm:text-4xl">
              <span className="block">MY DEPARTMENT</span>
              <span className="block">APPLICATION</span>
            </h1>
          </motion.div>

          <nav
            aria-label="Daftar aplikasi departemen"
            className="mt-12 grid w-full max-w-[38rem] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5"
          >
            {APPS_CONFIG.map((app, index) => (
              <AppTile key={app.id} app={app} theme={theme} index={index} />
            ))}
          </nav>
        </main>
      </div>
    </MotionConfig>
  );
}
