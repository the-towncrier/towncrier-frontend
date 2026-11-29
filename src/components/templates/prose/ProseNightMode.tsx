import React, { useState } from 'react';
import { MoonIcon, SunIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A reading column with a day / night switch. */
export function ProseNightMode({ story }: TemplateProps) {
  const [night, setNight] = useState(false);
  return (
    <section className={`w-full px-6 py-16 transition-colors duration-200 md:py-20 ${night ? 'bg-ink text-bone' : 'bg-paperwhite text-ink'}`}>
      <div className="mx-auto max-w-2xl">
        <button type="button" onClick={() => setNight((n) => !n)} aria-pressed={night} className={`ml-auto flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold ${night ? 'bg-char text-tc-sun' : 'bg-crierlight text-crier'}`}>
          {night ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />} {night ? 'Day' : 'Night'}
        </button>
        <div className="mt-6 space-y-5 font-serif text-xl leading-[1.75]">{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
    </section>);

}