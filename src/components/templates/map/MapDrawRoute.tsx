import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The route draws itself as you scroll down. */
export function MapDrawRoute({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center center'] });
  const pl = story.places;
  const d = pl.reduce((acc, p, i) => i === 0 ? `M ${p.x} ${p.y}` : `${acc} Q ${(pl[i - 1].x + p.x) / 2} ${Math.min(pl[i - 1].y, p.y) - 8} ${p.x} ${p.y}`, '');
  return (
    <section ref={ref} className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-white md:text-7xl">The journey</h2>
      <div className="relative mt-8 h-[440px] rounded-[24px] bg-crierdeep">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]" aria-hidden>
          <path d={d} fill="none" stroke="#2a4aa0" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          <motion.path d={d} fill="none" stroke="#ffd23d" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" style={reduce ? undefined : { pathLength: scrollYProgress }} />
        </svg>
        {pl.map((p) =>
        <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `calc(1rem + ${p.x}% * 0.94)`, top: `calc(1rem + ${p.y}% * 0.9)` }}>
            <span className="mx-auto block h-3 w-3 rounded-full bg-white" />
            <span className="mt-1 block whitespace-nowrap text-xs font-semibold text-white">{p.name}</span>
          </div>
        )}
      </div>
      <p className="mt-3 font-mono text-[11px] text-criersoft">{story.routeNote}</p>
    </section>);

}