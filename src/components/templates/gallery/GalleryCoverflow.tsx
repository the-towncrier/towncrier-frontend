import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A 3D carousel: the centre image faces you, neighbours angle away. */
export function GalleryCoverflow({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.photos.length;
  return (
    <section className="w-full overflow-hidden bg-crierdeep px-6 py-16 md:py-20">
      <div className="relative mx-auto h-[380px] max-w-5xl [perspective:1400px]">
        {story.photos.map((p, k) => {
          const off = (k - i + n + Math.floor(n / 2)) % n - Math.floor(n / 2);
          const hidden = Math.abs(off) > 2;
          return (
            <img key={p.src} src={p.src} alt={off === 0 ? p.caption : ''} aria-hidden={off !== 0} className="absolute left-1/2 top-0 h-[340px] w-[300px] rounded-[20px] object-cover shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-[transform,opacity] duration-300 ease-out" style={{ transform: `translateX(calc(-50% + ${off * 190}px)) rotateY(${off * -35}deg) scale(${off === 0 ? 1 : 0.85})`, zIndex: 10 - Math.abs(off), opacity: hidden ? 0 : 1 }} />);

        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous image" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white"><ArrowLeftIcon className="h-5 w-5" /></button>
        <p className="max-w-md text-center text-white/85">{story.photos[i].caption}</p>
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next image" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crier"><ArrowRightIcon className="h-5 w-5" /></button>
      </div>
    </section>);

}