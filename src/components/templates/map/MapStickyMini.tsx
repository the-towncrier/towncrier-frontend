import React, { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

function Stop({ i, name, note, onIn }: {i: number;name: string;note: string;onIn: (i: number) => void;}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {if (inView) onIn(i);}, [inView, i, onIn]);
  return (
    <li ref={ref} className="min-h-[220px] border-t border-hair py-8">
      <p className="font-mono text-xs text-crier">Stop {i + 1}</p>
      <p className="mt-1 font-tight text-3xl font-bold">{name}</p>
      <p className="mt-2 text-lg text-stone">{note}</p>
    </li>);

}

/** A sticky map that lights each stop as its text scrolls past. */
export function MapStickyMini({ story }: TemplateProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div className="md:sticky md:top-6 md:h-[420px] md:self-start">
        <div className="h-[320px] rounded-[24px] bg-crierlight p-4 md:h-full"><RouteMap places={story.places} active={active} className="h-full" /></div>
      </div>
      <ol>{story.places.map((p, i) => <Stop key={p.name} i={i} name={p.name} note={p.note} onIn={setActive} />)}</ol>
    </section>);

}