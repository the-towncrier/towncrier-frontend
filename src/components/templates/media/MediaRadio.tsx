import React, { useEffect, useState } from 'react';
import { PauseIcon, Volume2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { cancelSpeech, claimSpeech, releaseSpeech, speakText, speechSupported, SpeechOwner } from '../../../utils/speech';

/** Tune a radio dial: each station is a chapter, read aloud on request and always shown as text. */
export function MediaRadio({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [onAir, setOnAir] = useState(false);
  const [owner] = useState<SpeechOwner>(() => ({ stop: () => undefined }));
  owner.stop = () => setOnAir(false);
  const n = story.chapters.length;
  const ch = story.chapters[i];

  useEffect(() => () => releaseSpeech(owner), [owner]);

  const read = (k: number) => {
    claimSpeech(owner);
    cancelSpeech();
    setOnAir(true);
    const c = story.chapters[k];
    speakText(`${c.title}. ${c.body}`, { onEnd: () => setOnAir(false) });
  };
  const tune = (k: number) => {
    setI(k);
    if (onAir) read(k);
  };
  const toggle = () => {
    if (onAir) {
      cancelSpeech();
      releaseSpeech(owner);
      setOnAir(false);
    } else read(i);
  };

  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl rounded-[36px] bg-crier p-6 text-white shadow-[0_30px_60px_rgba(31,60,136,0.35)] md:p-10">
        <div className="flex items-center justify-between font-mono text-xs text-criersoft">
          <span>TOWNCRIER FM</span>
          <span>{(88 + i * 4.3).toFixed(1)} MHz</span>
        </div>
        <div className="relative mt-6 h-16 rounded-xl bg-white">
          {Array.from({ length: 41 }).map((_, k) => <span key={k} className="absolute top-2 w-px bg-ink/40" style={{ left: `${k / 40 * 100}%`, height: k % 5 ? 12 : 24 }} />)}
          <span className="absolute bottom-0 top-0 w-1 bg-crier transition-[left] duration-300 ease-out" style={{ left: `${i / Math.max(1, n - 1) * 100}%` }} />
        </div>
        <input type="range" min={0} max={n - 1} value={i} onChange={(e) => tune(Number(e.target.value))} aria-label="Tune to a chapter" className="mt-4 w-full accent-white" />
        <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
          <div aria-live="polite" className="max-w-2xl">
            <p className="font-mono text-xs text-criersoft">Now tuned to · Chapter {i + 1}</p>
            <p className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.04em]">{ch.title}</p>
            <p className="mt-2 leading-relaxed text-white/85">{ch.body}</p>
          </div>
          {speechSupported() &&
          <button type="button" onClick={toggle} className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 font-tight font-bold text-crier">{onAir ? <PauseIcon className="h-4 w-4" /> : <Volume2Icon className="h-4 w-4" />}{onAir ? 'Stop' : 'Read aloud'}</button>
          }
        </div>
      </div>
    </section>);

}