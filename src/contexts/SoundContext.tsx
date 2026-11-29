import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CueId, SoundscapeId, soundEngine } from '../utils/soundscapes';

interface SoundValue {
  enabled: boolean;
  setEnabled: (v: boolean) => void;
  toggle: () => void;
  playScape: (id: SoundscapeId | null) => void;
  previewScape: (id: SoundscapeId | null, durationMs?: number) => void;
  cue: (id: CueId) => void;
  pauseScape: () => void;
  resumeScape: () => void;
}

const SoundCtx = createContext<SoundValue | null>(null);
const KEY = 'towncrier:sound';

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(KEY) !== 'off';
    } catch {
      return true;
    }
  });
  const enabledRef = useRef(enabled);
  const scapeRef = useRef<SoundscapeId | null>(null);
  const previewTimeoutRef = useRef<number | null>(null);

  const clearPreviewTimeout = useCallback(() => {
    if (previewTimeoutRef.current !== null) {
      window.clearTimeout(previewTimeoutRef.current);
      previewTimeoutRef.current = null;
    }
  }, []);

  const setEnabled = useCallback((v: boolean) => {
    enabledRef.current = v;
    setEnabledState(v);
    try {
      localStorage.setItem(KEY, v ? 'on' : 'off');
    } catch {
      /* storage unavailable */
    }
    if (v && scapeRef.current) soundEngine.start(scapeRef.current);
    if (!v) {
      clearPreviewTimeout();
      soundEngine.stop();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
  }, [clearPreviewTimeout]);

  const toggle = useCallback(() => setEnabled(!enabledRef.current), [setEnabled]);

  const playScape = useCallback((id: SoundscapeId | null) => {
    clearPreviewTimeout();
    scapeRef.current = id;
    if (!id) {
      soundEngine.stop();
    } else if (enabledRef.current) {
      soundEngine.start(id);
    }
  }, [clearPreviewTimeout]);

  const previewScape = useCallback((id: SoundscapeId | null, durationMs = 5000) => {
    clearPreviewTimeout();
    if (!id) {
      scapeRef.current = null;
      soundEngine.stop();
      return;
    }
    scapeRef.current = id;
    if (enabledRef.current) {
      soundEngine.preview(id, durationMs);
    }
    previewTimeoutRef.current = window.setTimeout(() => {
      previewTimeoutRef.current = null;
      scapeRef.current = null;
    }, Math.max(1500, durationMs));
  }, [clearPreviewTimeout]);

  const cue = useCallback((id: CueId) => {
    if (enabledRef.current && scapeRef.current) soundEngine.cue(id);
  }, []);

  const pauseScape = useCallback(() => {
    soundEngine.pause();
  }, []);

  const resumeScape = useCallback(() => {
    if (enabledRef.current && scapeRef.current) {
      soundEngine.resume();
    }
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      if (enabledRef.current && scapeRef.current) {
        if (previewTimeoutRef.current !== null) {
          soundEngine.preview(scapeRef.current, 5000);
        } else {
          soundEngine.start(scapeRef.current);
        }
      }
    };
    window.addEventListener('click', unlockAudio, { once: true });
    window.addEventListener('touchstart', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    return () => {
      clearPreviewTimeout();
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      soundEngine.stop();
    };
  }, [clearPreviewTimeout]);

  const value = useMemo(
    () => ({ enabled, setEnabled, toggle, playScape, previewScape, cue, pauseScape, resumeScape }),
    [enabled, setEnabled, toggle, playScape, previewScape, cue, pauseScape, resumeScape]
  );
  return <SoundCtx.Provider value={value}>{children}</SoundCtx.Provider>;
}

export function useSound(): SoundValue {
  const v = useContext(SoundCtx);
  if (!v) throw new Error('useSound must be used inside SoundProvider');
  return v;
}
