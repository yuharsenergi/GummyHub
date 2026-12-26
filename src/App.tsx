import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { APPS_CONFIG, type AppConfigItem } from './data/appsConfig';
import { resolveSelectedAppId } from './utils/appNavigation';

interface AppTileProps {
  app: AppConfigItem;
  onSelect: (id: string) => void;
}

function AppTile({ app, onSelect }: AppTileProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(app.id)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`${app.label} — ${app.description}`}
      className="group relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border bg-white p-5 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171716]"
      style={{
        borderColor: hovered ? app.accentHex : '#E5E2DC',
      }}
    >
      <motion.span
        animate={{ y: hovered ? -10 : 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-base font-semibold tracking-tight text-[#171716] whitespace-nowrap sm:text-lg"
      >
        {app.label}
      </motion.span>

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 bottom-5 line-clamp-3 text-xs leading-snug text-[#57534E] sm:text-[13px]"
          >
            {app.description}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function App() {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return resolveSelectedAppId(params.get('app'), APPS_CONFIG);
  });

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSelectedAppId(resolveSelectedAppId(params.get('app'), APPS_CONFIG));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectedApp = selectedAppId
    ? APPS_CONFIG.find((item) => item.id === selectedAppId) ?? null
    : null;
  const SelectedComponent = selectedApp?.component;

  const openApp = (id: string) => {
    setSelectedAppId(id);
    const url = new URL(window.location.href);
    url.searchParams.set('app', id);
    window.history.pushState({}, '', url.toString());
  };

  const goHome = () => {
    setSelectedAppId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('app');
    window.history.pushState({}, '', url.toString());
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F5F4F0] text-[#171716]">
        <AnimatePresence mode="wait">
          {!selectedApp || !SelectedComponent ? (
            <motion.main
              key="launcher-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-16"
            >
              <h1 className="text-center font-display text-2xl font-semibold leading-tight tracking-tight text-[#171716] sm:text-3xl">
                <span className="block">MY DEPARTMENT</span>
                <span className="block">APPLICATION</span>
              </h1>

              <nav
                aria-label="Daftar aplikasi departemen"
                className="mt-12 grid w-full max-w-xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5"
              >
                {APPS_CONFIG.map((app) => (
                  <AppTile key={app.id} app={app} onSelect={openApp} />
                ))}
              </nav>
            </motion.main>
          ) : (
            <motion.div
              key={selectedApp.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-screen"
            >
              <header className="sticky top-0 z-30 border-b border-[#E5E2DC] bg-[#F5F4F0]/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-6">
                  <button
                    type="button"
                    onClick={goHome}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2 text-sm font-medium text-[#171716] transition-colors hover:bg-[#EAE7E0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171716]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Kembali
                  </button>

                  <span
                    className="font-display text-base font-semibold tracking-tight whitespace-nowrap shrink-0"
                    style={{ color: selectedApp.accentHex }}
                  >
                    {selectedApp.label}
                  </span>
                </div>
              </header>

              <main className="mx-auto max-w-4xl px-6 py-10">
                <div className="rounded-3xl border border-[#E5E2DC] bg-white p-6 md:p-8">
                  <SelectedComponent app={selectedApp} />
                </div>
              </main>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
