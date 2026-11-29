import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CookieIcon, XIcon } from 'lucide-react';

const STORAGE_KEY = 'towncrier_cookie_consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        const timer = setTimeout(() => setVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleChoice = (level: 'all' | 'essential') => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level, timestamp: new Date().toISOString() }));
    } catch {}
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          aria-label="Cookie Preferences"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100%-2rem)] max-w-sm rounded-[24px] bg-white border border-hair p-5 text-ink shadow-[0_20px_50px_rgba(15,19,28,0.18)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-crierlight text-crier">
                <CookieIcon className="h-4 w-4" />
              </div>
              <p className="font-tight text-sm font-bold text-ink tracking-tight">
                Cookies & storage
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="rounded-full p-1 text-stone hover:bg-canvas hover:text-ink transition-colors"
              aria-label="Dismiss cookie notice"
            >
              <XIcon className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-xs text-stone leading-relaxed">
            We use essential storage to keep you signed in and save your story drafts and sound preferences. No third-party ad tracking. Read our{' '}
            <Link to="/privacy" className="font-semibold text-crier underline underline-offset-2 hover:text-crierdeep">
              Privacy Policy
            </Link>.
          </p>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="flex-1 rounded-full bg-crier py-2.5 text-xs font-semibold text-white transition-all hover:bg-crierdeep active:scale-95 shadow-sm"
            >
              Accept All
            </button>

            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="flex-1 rounded-full bg-canvas py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-hair active:scale-95"
            >
              Essential Only
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
