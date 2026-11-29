import React, { useState } from 'react';
import { HandIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Press and hold to travel back in time. Let go to return. */
export function CompareHold({ story }: TemplateProps) {
  const c = story.compare;
  const [held, setHeld] = useState(false);
  const side = held ? c.then : c.now;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <button
        type="button"
        onClick={() => setHeld((v) => !v)}
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        onKeyDown={(e) => e.key === ' ' && setHeld(true)}
        onKeyUp={() => setHeld(false)}
        aria-pressed={held}
        className="relative block h-[460px] w-full select-none overflow-hidden rounded-[28px] md:h-[560px]">
        
        <img src={c.now.image} alt={c.now.caption} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${held ? 'opacity-0' : 'opacity-100'}`} />
        <img src={c.then.image} alt={c.then.caption} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${held ? 'opacity-100' : 'opacity-0'}`} />
        <span className="absolute left-6 top-6 font-anton text-8xl leading-none text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.5)]">{side.year}</span>
        <span className="absolute bottom-6 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-crier px-5 py-3 font-tight text-sm font-bold text-white">
          <HandIcon className="h-4 w-4" /> {held ? 'Let go to return' : 'Hold to go back'}
        </span>
      </button>
      <p className="mt-4 font-serif text-xl italic text-bone/80">{side.caption}</p>
    </section>);

}