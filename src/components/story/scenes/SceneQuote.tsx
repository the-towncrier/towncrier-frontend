import { useEffect, useState } from 'react';
import { FlowReveal } from '../kit/FlowReveal';
import { PauseIcon, Volume2Icon } from 'lucide-react';
import { useSound } from '../../../contexts/SoundContext';

interface SceneQuoteProps {
  quote: string;
  by: string;
  speak?: boolean;
  audioSrc?: string;
  tone?: 'accent' | 'surface' | 'dark';
  note?: string;
}

export function SceneQuote({ quote, by, speak = false, audioSrc, tone = 'surface', note }: SceneQuoteProps) {
  const { enabled } = useSound();
  const [talking, setTalking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!enabled) {
      setTalking(false);
      if (supported) window.speechSynthesis.cancel();
    }
  }, [enabled, supported]);

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  const play = () => {
    if (!enabled) return;

    if (talking) {
      if (supported) window.speechSynthesis.cancel();
      setTalking(false);
      return;
    }

    if (audioSrc) {
      const audio = new Audio(audioSrc);
      audio.onended = () => setTalking(false);
      audio.onerror = () => {
        // Fallback to speech synthesis if audio file fails
        if (supported) {
          const u = new SpeechSynthesisUtterance(quote);
          u.rate = 0.88;
          u.pitch = 0.85;
          u.onend = () => setTalking(false);
          window.speechSynthesis.speak(u);
        } else {
          setTalking(false);
        }
      };
      audio.play().then(() => setTalking(true)).catch(() => {
        if (supported) {
          const u = new SpeechSynthesisUtterance(quote);
          u.rate = 0.88;
          u.pitch = 0.85;
          u.onend = () => setTalking(false);
          window.speechSynthesis.speak(u);
          setTalking(true);
        }
      });
      return;
    }

    if (supported) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(quote);
      u.rate = 0.88;
      u.pitch = 0.85;
      u.onend = () => setTalking(false);
      window.speechSynthesis.speak(u);
      setTalking(true);
    }
  };

  const bg = tone === 'accent' ? 'bg-s-accent text-s-on-accent' : tone === 'dark' ? 'bg-s-bg text-s-fg' : 'bg-s-surface text-s-fg';

  return (
    <section className={`flex min-h-[75vh] md:min-h-screen items-center px-4 py-16 sm:px-8 sm:py-24 md:px-16 ${bg}`}>
      <FlowReveal className="mx-auto max-w-5xl">
        <figure>
          <blockquote className="font-serif text-3xl sm:text-5xl md:text-7xl lg:text-8xl italic leading-[1.12] sm:leading-[1.04]">
            “{quote}”
          </blockquote>
          <figcaption className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-widest opacity-85 font-medium">{by}</span>
            {(speak || audioSrc) && (
              <button
                type="button"
                onClick={play}
                disabled={!enabled}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-current px-4 py-2 text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
              >
                {talking ? <PauseIcon className="h-4 w-4 animate-pulse" /> : <Volume2Icon className="h-4 w-4" />}
                {enabled ? (talking ? 'Stop' : 'Hear it') : 'Turn sound on to hear it'}
              </button>
            )}
          </figcaption>
          {note && <p className="mt-4 text-xs sm:text-sm opacity-65 leading-relaxed">{note}</p>}
        </figure>
      </FlowReveal>
    </section>
  );
}