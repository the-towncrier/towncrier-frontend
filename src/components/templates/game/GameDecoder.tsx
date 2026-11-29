import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const shift = (s: string, n: number) => s.replace(/[A-Z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65));

/** A coded message from the archive. Turn the dial to crack it. */
export function GameDecoder({ story }: TemplateProps) {
  const word = story.words[0].word.toUpperCase();
  const key = 3;
  const coded = useMemo(() => shift(word, key), [word]);
  const [dial, setDial] = useState(0);
  const attempt = shift(coded, -dial);
  const solved = attempt === word;
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">Intercepted message · {story.place}</p>
      <h2 className="mt-2 font-anton text-5xl uppercase leading-none md:text-7xl">Crack the code</h2>
      <p className="mt-2 text-stone">Hint: {story.words[0].hint}</p>
      <p className="mt-8 break-all font-mono text-5xl tracking-[0.2em] text-ink/40 md:text-6xl">{coded}</p>
      <p className={`mt-3 break-all font-mono text-5xl tracking-[0.2em] md:text-6xl ${solved ? 'text-crier' : 'text-ink'}`} aria-live="polite">{attempt}</p>
      <div className="mt-8 flex max-w-md items-center gap-4">
        <span className="font-mono text-sm">Shift</span>
        <input type="range" min={0} max={25} value={dial} onChange={(e) => setDial(Number(e.target.value))} aria-label="Cipher shift" className="flex-1 accent-[#1f3c88]" />
        <span className="w-8 font-mono text-lg">{dial}</span>
      </div>
      {solved && <p className="mt-6 inline-block rounded-full bg-crier px-5 py-2 font-tight font-bold text-white">Decoded! Shift {key}.</p>}
    </section>);

}