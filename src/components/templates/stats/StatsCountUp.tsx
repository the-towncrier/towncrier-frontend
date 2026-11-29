import React, { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

function Counter({ value }: {value: string;}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const m = useMemo(() => value.match(/^(\D*)([\d,.]+)(.*)$/), [value]);
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : NaN;
  const isYear = m ? /^\d{4}$/.test(m[2]) : false;
  const animates = !!m && !isYear && !reduce && !Number.isNaN(target);
  const [shown, setShown] = useState(animates ? 0 : target);
  useEffect(() => {
    if (!inView || !animates) return;
    const c = animate(0, target, { duration: 1.2, ease: [0.23, 1, 0.32, 1], onUpdate: (v) => setShown(v) });
    return () => c.stop();
  }, [inView, animates, target]);
  if (!m || Number.isNaN(target)) return <span ref={ref}>{value}</span>;
  const text = isYear ? m[2] : Math.round(shown).toLocaleString();
  return <span ref={ref}>{m[1]}{text}{m[3]}</span>;
}

/** Numbers count up when they scroll into view. Non-numeric values show as-is. */
export function StatsCountUp({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.stats.map((s) =>
        <div key={s.label}>
            <p className="font-anton text-7xl leading-none md:text-8xl"><Counter value={s.value} /></p>
            <p className="mt-3 max-w-[240px] text-white/80">{s.label}</p>
          </div>
        )}
      </div>
    </section>);

}