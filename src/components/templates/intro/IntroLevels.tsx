import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

type Level = 'kid' | 'standard' | 'deep';

/** Pick a depth: explain it simply, normally, or in detail. */
export function IntroLevels({ story }: TemplateProps) {
  const [level, setLevel] = useState<Level>('standard');
  const text: Record<Level, string> = { kid: story.hook, standard: story.summary, deep: story.body.slice(0, 2).join(' ') || story.summary };
  const tabs: {id: Level;label: string;}[] = [{ id: 'kid', label: 'Like I’m 10' }, { id: 'standard', label: 'Standard' }, { id: 'deep', label: 'Go deeper' }];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div role="tablist" aria-label="Explanation depth" className="inline-flex rounded-full bg-white p-1">
        {tabs.map((t) =>
        <button key={t.id} type="button" role="tab" aria-selected={level === t.id} onClick={() => setLevel(t.id)} className={`h-11 rounded-full px-5 font-tight text-sm font-bold transition-colors duration-150 ${level === t.id ? 'bg-crier text-white' : 'text-crier hover:bg-crierlight'}`}>{t.label}</button>
        )}
      </div>
      <p role="tabpanel" className={`mt-8 max-w-3xl text-ink ${level === 'kid' ? 'font-tight text-3xl font-bold leading-snug' : 'text-xl leading-relaxed'}`}>{text[level]}</p>
    </section>);

}