import React, { useState } from 'react';
import { SearchIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Search the story's terms as you type. */
export function GlossarySearch({ story }: TemplateProps) {
  const [q, setQ] = useState('');
  const list = story.terms.filter((t) => `${t.term} ${t.meaning}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <label className="flex h-14 items-center gap-3 rounded-full border-2 border-hair px-5 focus-within:border-crier">
        <SearchIcon className="h-5 w-5 text-crier" />
        <span className="sr-only">Search terms</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search words in this story" className="h-full flex-1 bg-transparent text-lg outline-none placeholder:text-stone" />
      </label>
      <ul className="mt-6 divide-y divide-hair">
        {list.map((t) => <li key={t.term} className="py-4"><p className="font-tight text-xl font-bold">{t.term}</p><p className="text-stone">{t.meaning}</p></li>)}
      </ul>
      {list.length === 0 && <p className="mt-6 text-stone">No words match “{q}”.</p>}
    </section>);

}