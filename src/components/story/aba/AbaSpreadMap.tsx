import { motion } from 'framer-motion';
import { useActiveSection } from '../../../hooks/useActiveSection';
import { spreadStops } from '../../../data/aba';

const STOP_IDS = spreadStops.map((s) => s.id);

export function AbaSpreadMap() {
  const active = useActiveSection(STOP_IDS);
  const activeIdx = Math.max(STOP_IDS.indexOf(active), 0);

  return (
    <section id="spread" className="px-6 md:px-16">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="sticky top-0 flex h-screen flex-col justify-center">
            <h2 className="font-display text-5xl italic leading-none md:text-7xl">The word spreads.</h2>
            <svg viewBox="0 0 420 480" className="mt-6 max-h-[70vh] w-full" role="img" aria-label="Schematic map of southeastern Nigeria showing how the uprising spread">
              <path d="M20 440 C120 420 180 470 260 450 S380 420 410 440 L410 480 L20 480 Z" fill="var(--surface)" />
              <path d="M60 20 C80 120 50 220 90 300 S100 420 120 450" fill="none" stroke="var(--muted)" strokeWidth="2" />
              {spreadStops.slice(1, activeIdx + 1).map((s, i) => {
                const prev = spreadStops[i];
                return (
                  <motion.line key={s.id} x1={prev.x} y1={prev.y} x2={s.x} y2={s.y} stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} />);

              })}
              {spreadStops.map((s, i) => {
                const reached = i <= activeIdx;
                const current = i === activeIdx;
                return (
                  <g key={s.id}>
                    {current &&
                    <motion.circle cx={s.x} cy={s.y} r={10} fill="none" stroke="var(--accent)" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 2.8, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }} style={{ transformOrigin: `${s.x}px ${s.y}px` }} />
                    }
                    <circle cx={s.x} cy={s.y} r={current ? 9 : 6} fill={reached ? 'var(--accent)' : 'var(--bg)'} stroke={reached ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.5" />
                    <text x={s.x + 14} y={s.y + 4} fill={reached ? 'var(--fg)' : 'var(--muted)'} fontSize="14" fontFamily="Inter">{s.place}</text>
                  </g>);

              })}
            </svg>
            <p className="font-mono text-[10px] uppercase tracking-wider text-s-muted">Schematic map · not to scale</p>
          </div>
        </div>
        <ol className="lg:col-span-5">
          {spreadStops.map((s) =>
          <li key={s.id} id={s.id} className="flex min-h-[85vh] flex-col justify-center">
              <p className="font-mono text-xs uppercase tracking-widest text-s-accent">{s.date}</p>
              <h3 className="mt-2 font-display text-6xl md:text-7xl">{s.place}</h3>
              <p className="mt-4 max-w-sm text-xl leading-snug opacity-85">{s.text}</p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}