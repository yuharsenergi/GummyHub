import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import type { AppConfigItem } from '../data/appsConfig';
import type { ThemeMode } from '../utils/theme';
import { getNextQuipIndex } from '../utils/routeMatch';

interface NotCookedPageProps {
  app: AppConfigItem | null;
  requestedPath: string;
  theme: ThemeMode;
  onBackHome: () => void;
}

const SLANG_QUIPS = [
  'Oops, the bread is not cooked yet.',
  'Still rising in the oven — give it a minute.',
  'Raw dough alert. This app is not live yet.',
  'Half-baked on the intranet. Check back soon.',
];

export function NotCookedPage({
  app,
  requestedPath,
  theme,
  onBackHome,
}: NotCookedPageProps) {
  const [quipIndex, setQuipIndex] = useState(0);
  const [bumpCount, setBumpCount] = useState(0);
  const [checking, setChecking] = useState(false);
  const [checkNote, setCheckNote] = useState<string | null>(null);

  const accentColor = app
    ? theme === 'dark'
      ? app.accentDarkHex
      : app.accentHex
    : theme === 'dark'
      ? '#FBBF24'
      : '#B45309';

  const displayName = app?.label ?? (requestedPath.replace(/^\//, '') || 'This App');
  const targetUrl = app?.url.trim() || requestedPath;

  const handlePeekOven = () => {
    setBumpCount((prev) => prev + 1);
    setQuipIndex((prev) => getNextQuipIndex(prev, SLANG_QUIPS.length));
    setCheckNote(null);
  };

  const handleRetry = async () => {
    setChecking(true);
    setCheckNote(null);
    setBumpCount((prev) => prev + 1);

    try {
      const target = targetUrl.startsWith('/') || targetUrl.startsWith('http') ? targetUrl : '';
      if (!target || app?.deployed === false) {
        await new Promise((resolve) => window.setTimeout(resolve, 420));
        setCheckNote('Still not live yet. Flip deployed: true in appsConfig.ts once it is up.');
        return;
      }

      const response = await fetch(target, { method: 'GET', cache: 'no-store' });
      const text = await response.text();
      const looksLikeLauncher = text.includes('GummyHub — My Department Application');

      if (response.ok && !looksLikeLauncher) {
        window.location.assign(target);
        return;
      }
      setCheckNote(`Still baking — ${target} is not serving an active app yet.`);
    } catch {
      setCheckNote(`Could not reach ${targetUrl}. Confirm the service is running on the intranet.`);
    } finally {
      setChecking(false);
    }
  };

  return (
    <motion.main
      key="not-cooked-view"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-20"
    >
      <div className="w-full max-w-lg rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-[var(--tile-shadow)] sm:p-10">
        <motion.button
          type="button"
          onClick={handlePeekOven}
          whileTap={{ scale: 0.94 }}
          aria-label="Peek inside the toaster for another message"
          title="Click to peek"
          className="group mx-auto mb-6 flex h-28 w-28 cursor-pointer items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--canvas)] transition-colors hover:border-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
        >
          <motion.svg
            key={bumpCount}
            initial={{ y: 0, rotate: 0 }}
            animate={{
              y: [0, -6, 0],
              rotate: [0, -2.5, 2.5, 0],
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            viewBox="0 0 96 96"
            className="h-20 w-20"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle rising steam curls */}
            <motion.path
              d="M36 22c0-4 3-5 3-9"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ opacity: 0.25, y: 2 }}
              animate={{ opacity: [0.25, 0.9, 0.25], y: [2, -3, 2] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M48 20c0-4 3-5 3-9"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ opacity: 0.4, y: 3 }}
              animate={{ opacity: [0.4, 1, 0.4], y: [3, -2, 3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
            />
            <motion.path
              d="M60 22c0-4 3-5 3-9"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ opacity: 0.2, y: 2 }}
              animate={{ opacity: [0.2, 0.85, 0.2], y: [2, -3, 2] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />

            {/* Bread loaf popping gently */}
            <motion.g
              initial={{ y: 2 }}
              animate={{ y: bumpCount > 0 ? -5 : 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              <path
                d="M28 45c0-10 7-16 20-16s20 6 20 16v9H28v-9Z"
                fill={theme === 'dark' ? '#D6A46F' : '#F3D2A2'}
                stroke={theme === 'dark' ? '#F4F3EF' : '#171716'}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M36 37c4-2 8-2 12-1"
                stroke={theme === 'dark' ? '#7C4D21' : '#B4793B'}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Minimal toaster body */}
            <rect
              x="16"
              y="46"
              width="64"
              height="30"
              rx="8"
              fill={theme === 'dark' ? '#262623' : '#FFFFFF'}
              stroke={theme === 'dark' ? '#F4F3EF' : '#171716'}
              strokeWidth="2.4"
            />
            <rect
              x="28"
              y="56"
              width="28"
              height="4"
              rx="2"
              fill={theme === 'dark' ? '#3F3E3A' : '#E2DFD9'}
            />
            <circle cx="67" cy="61" r="4" fill={accentColor} />
            <path
              d="M26 76v4M70 76v4"
              stroke={theme === 'dark' ? '#F4F3EF' : '#171716'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </motion.svg>
        </motion.button>

        <p className="text-xs font-medium text-[var(--ink-muted)]">
          <span>{displayName}</span>
          <span aria-hidden="true"> · </span>
          <span>Route unavailable</span>
        </p>

        <div className="mt-2 min-h-[4rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={quipIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-balance font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              {SLANG_QUIPS[quipIndex]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {app
            ? `${app.label} (${app.description}) is not reachable right now.`
            : 'We could not find an active application at this address.'}
        </p>

        <div className="mt-6 space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--canvas)] p-4 text-left text-xs text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
            <span className="font-medium text-[var(--ink)]">Target path</span>
            <code className="font-mono text-[var(--ink)]">{targetUrl}</code>
          </div>
          <ul className="space-y-1.5 pt-0.5 leading-relaxed">
            <li>• The app has not been built or deployed to this server yet.</li>
            <li>• The service or Nginx route may currently be paused.</li>
            <li>• Double-check its URL inside src/data/appsConfig.ts.</li>
          </ul>
        </div>

        {checkNote && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 text-xs font-medium"
            style={{ color: accentColor }}
          >
            {checkNote}
          </p>
        )}

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--canvas)] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Launcher
          </button>

          <button
            type="button"
            onClick={handleRetry}
            disabled={checking}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink-muted)] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
          >
            <RefreshCw
              className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {checking ? 'Checking...' : 'Check Again'}
          </button>
        </div>

        <p className="mt-5 text-[11px] text-[var(--ink-muted)]">
          Tap the toaster to cycle another message.
        </p>
      </div>
    </motion.main>
  );
}
