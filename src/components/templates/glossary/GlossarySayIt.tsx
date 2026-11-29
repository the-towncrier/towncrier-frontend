import React, { useState } from 'react';
import { Volume2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Each word with a "say it" button using the browser's voice. */
export function GlossarySayIt({ story }: TemplateProps) {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const say = (word: string) => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.rate = 0.85;
    u.onend = () => setSpeaking(null);
    setSpeaking(word);
    window.speechSynthesis.speak(u);
  };
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-ink">Say it right</h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {story.terms.map((t) =>
        <li key={t.term} className="flex items-start gap-4 rounded-[20px] bg-white p-5">
            <button type="button" onClick={() => say(t.term)} disabled={!supported} aria-label={`Hear ${t.term}`} className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ${speaking === t.term ? 'bg-tc-sun text-ink' : 'bg-crier text-white'} disabled:opacity-40`}><Volume2Icon className="h-5 w-5" /></button>
            <span><span className="block font-tight text-xl font-bold text-ink">{t.term}</span><span className="text-stone">{t.meaning}</span></span>
          </li>
        )}
      </ul>
      {!supported && <p className="mt-4 text-sm text-stone">Your browser can’t speak words aloud.</p>}
    </section>);

}