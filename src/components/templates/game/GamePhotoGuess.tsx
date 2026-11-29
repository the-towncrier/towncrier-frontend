import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A zoomed-in crop; guess which caption it belongs to. It zooms out on each wrong guess. */
export function GamePhotoGuess({ story }: TemplateProps) {
  const photos = story.photos.filter((p, i, a) => a.findIndex((x) => x.caption === p.caption) === i).slice(0, 4);
  const [target, setTarget] = useState(0);
  const [tries, setTries] = useState(0);
  const [won, setWon] = useState(false);
  const zoom = won ? 100 : Math.max(100, 400 - tries * 100);
  const order = useMemo(() => photos.map((_, i) => i).sort((a, b) => (a * 3 + target) % 4 - (b * 3 + target) % 4), [photos, target]);
  const p = photos[target];
  if (photos.length < 2) return null;
  const pick = (i: number) => {if (won) return;if (i === target) setWon(true);else setTries((x) => x + 1);};
  return (
    <section className="grid w-full items-center gap-8 bg-crierdeep px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <div role="img" aria-label="Zoomed-in photo" className="aspect-square w-full rounded-[24px] bg-cover transition-[background-size] duration-300 ease-out" style={{ backgroundImage: `url(${p.src})`, backgroundSize: `${zoom}%`, backgroundPosition: 'center' }} />
      <div>
        <h2 className="font-anton text-5xl uppercase">What’s in the picture?</h2>
        <ul className="mt-6 space-y-2">
          {order.map((i) => <li key={i}><button type="button" onClick={() => pick(i)} className={`w-full rounded-[16px] p-4 text-left transition-colors duration-150 ${won && i === target ? 'bg-tc-sun text-ink' : 'bg-white/10 hover:bg-white/20'}`}>{photos[i].caption}</button></li>)}
        </ul>
        {won && <button type="button" onClick={() => {setWon(false);setTries(0);setTarget((target + 1) % photos.length);}} className="mt-5 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Next picture</button>}
      </div>
    </section>);

}