import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const STORE_KEY = 'towncrier:scroll';

function readStore(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

function savePosition(key: string, path: string, y: number) {
  const store = readStore();
  if (key) store[key] = y;
  if (path) store[`path:${path}`] = y;
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* storage unavailable */
  }
}

function jump(y: number) {
  if (typeof window !== 'undefined') {
    if ((window as any).__towncrier_lenis) {
      (window as any).__towncrier_lenis.scrollTo(y, { immediate: true });
    }
    window.scrollTo({ top: y, left: 0, behavior: 'instant' as ScrollBehavior });
  }
}

function isPageReload(): boolean {
  try {
    if (typeof performance !== 'undefined') {
      const entries = performance.getEntriesByType('navigation');
      if (entries.length > 0) {
        return (entries[0] as PerformanceNavigationTiming).type === 'reload';
      }
      return (performance as any).navigation?.type === 1;
    }
  } catch {}
  return false;
}

/**
 * Remembers the scroll position of every history entry.
 * - Refresh: returns to top (0).
 * - Back / forward: returns to the exact position and section you left.
 * - New navigation: starts at top or jump to #section.
 */
export function ScrollManager() {
  const location = useLocation();
  const navType = useNavigationType();
  const current = useRef({
    key: location.key,
    path: location.pathname + location.search,
    y: typeof window === 'undefined' ? 0 : window.scrollY,
  });
  const restoring = useRef(false);
  const initialLoadHandled = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let frame = 0;
    const onScroll = () => {
      if (restoring.current) return;
      current.current.y = window.scrollY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        savePosition(current.current.key, current.current.path, current.current.y);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    // 1. Check if user refreshed the page — always reset to top!
    if (!initialLoadHandled.current) {
      initialLoadHandled.current = true;
      if (isPageReload()) {
        jump(0);
        current.current = {
          key: location.key,
          path: location.pathname + location.search,
          y: 0,
        };
        return undefined;
      }
    }

    // 2. Lock in outgoing page's last position
    const prevPathname = current.current.path.split('?')[0];
    const isSamePathname = prevPathname === location.pathname;

    if (current.current.key !== location.key) {
      savePosition(current.current.key, current.current.path, current.current.y);
    }
    const currentPath = location.pathname + location.search;
    current.current = { key: location.key, path: currentPath, y: isSamePathname ? (typeof window !== 'undefined' ? window.scrollY : 0) : 0 };

    let timer = 0;
    const finish = () => {
      restoring.current = false;
      current.current.y = window.scrollY;
      savePosition(location.key, currentPath, window.scrollY);
    };

    // 3. Back / forward navigation (POP): restore exact previous position
    if (navType === 'POP') {
      const store = readStore();
      const saved = store[location.key] ?? store[`path:${currentPath}`];
      if (saved !== undefined && saved > 0) {
        restoring.current = true;
        let tries = 0;
        const attempt = () => {
          jump(saved);
          tries += 1;
          if (Math.abs(window.scrollY - saved) > 4 && tries < 50) {
            timer = window.setTimeout(attempt, 60);
          } else {
            finish();
          }
        };
        attempt();

        const cancel = () => {
          clearTimeout(timer);
          finish();
        };
        window.addEventListener('wheel', cancel, { once: true, passive: true });
        window.addEventListener('touchstart', cancel, { once: true, passive: true });
        window.addEventListener('keydown', cancel, { once: true });
        return () => {
          clearTimeout(timer);
          restoring.current = false;
          window.removeEventListener('wheel', cancel);
          window.removeEventListener('touchstart', cancel);
          window.removeEventListener('keydown', cancel);
        };
      }
    }

    // 4. Anchor hash navigation
    if (location.hash && !location.hash.includes('access_token=') && !location.hash.includes('error=')) {
      const toHash = (n: number) => {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' as ScrollBehavior, block: 'start' });
        } else if (n > 0) {
          timer = window.setTimeout(() => toHash(n - 1), 50);
        }
      };
      toHash(100); // up to 5 s: the page may still be downloading
      return () => clearTimeout(timer);
    }

    // 5. New page navigation: only start at top if navigating to a DIFFERENT page!
    if (!isSamePathname) {
      jump(0);
    }
    return undefined;
  }, [location.key, location.hash, location.pathname, navType]);

  return null;
}