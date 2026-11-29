import { useEffect, useState } from 'react';
import { useNarration } from '../contexts/NarrationContext';

/**
 * Playback state for media templates. Inside a NarrationProvider this is real narration
 * (the device voice reading the story's lines); outside one it falls back to a silent clock.
 */
export function usePlayback(seconds: number) {
  const narration = useNarration();
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing || narration) return;
    const id = window.setInterval(() => {
      setT((v) => {
        if (v + 0.25 >= seconds) {
          setPlaying(false);
          return seconds;
        }
        return v + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, seconds, narration]);

  if (narration) return narration;

  const toggle = () => {
    if (t >= seconds) setT(0);
    setPlaying((p) => !p);
  };

  return { playing, t, progress: t / seconds, toggle, seek: (p: number) => setT(p * seconds) };
}

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}