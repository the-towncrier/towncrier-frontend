import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Terms step down the page like a staircase. */
export function GlossaryLadder({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="space-y-3">
        {story.terms.map((t, i) =>
        <li key={t.term} className="max-w-xl rounded-[20px] bg-white p-5" style={{ marginLeft: `min(${i * 8}%, 40%)` }}>
            <p className="font-tight text-xl font-bold text-crier">{t.term}</p>
            <p className="text-ink">{t.meaning}</p>
          </li>
        )}
      </ul>
    </section>);

}