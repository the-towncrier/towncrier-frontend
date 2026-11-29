import { useState } from 'react';
import { motion } from 'framer-motion';

export function GoldScale() {
  const [tons, setTons] = useState(0);
  const tilt = tons / 18 * 14;
  const value = Math.round(100 - tons / 18 * 20);

  return (
    <section className="bg-s-surface px-6 py-28 text-s-fg md:px-16 md:py-36">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl leading-none md:text-7xl">Spend like Musa.</h2>
          <p className="mt-5 max-w-md text-lg text-s-muted">Drag to pour gold into Cairo’s market. Watch what happens to its value.</p>
          <label htmlFor="gold-range" className="mt-10 block font-mono text-xs uppercase tracking-widest text-s-muted">
            Gold spent: <span className="text-s-fg">{tons} tonnes</span>
          </label>
          <input
            id="gold-range"
            type="range"
            min={0}
            max={18}
            value={tons}
            onChange={(e) => setTons(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--accent)]" />
          
          <p className="mt-10 font-display text-7xl md:text-8xl" aria-live="polite">
            {value}%
            <span className="block font-mono text-xs uppercase tracking-widest text-s-muted">value of gold in Cairo</span>
          </p>
          <p className="mt-6 text-xs text-s-muted">Illustrative. Modern estimates of his gold range widely (some say ~18 tonnes); the exact price drop isn’t recorded.</p>
        </div>
        <div className="flex justify-center" aria-hidden>
          <svg viewBox="0 0 300 240" className="w-full max-w-md">
            <rect x="145" y="60" width="10" height="160" rx="4" fill="currentColor" opacity="0.8" />
            <rect x="100" y="220" width="100" height="12" rx="6" fill="currentColor" opacity="0.8" />
            <motion.g animate={{ rotate: tilt }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} style={{ originX: 0.5, originY: 0 }}>
              <rect x="40" y="56" width="220" height="8" rx="4" fill="currentColor" />
              <line x1="55" y1="60" x2="40" y2="130" stroke="currentColor" strokeWidth="2" />
              <line x1="55" y1="60" x2="70" y2="130" stroke="currentColor" strokeWidth="2" />
              <line x1="245" y1="60" x2="230" y2="130" stroke="currentColor" strokeWidth="2" />
              <line x1="245" y1="60" x2="260" y2="130" stroke="currentColor" strokeWidth="2" />
              <path d="M30 130 h50 a25 12 0 0 1 -50 0z" fill="currentColor" opacity="0.5" />
              <path d="M220 130 h50 a25 12 0 0 1 -50 0z" fill="var(--accent)" />
              {Array.from({ length: Math.ceil(tons / 3) }).map((_, i) =>
              <circle key={i} cx={232 + i % 3 * 13} cy={124 - Math.floor(i / 3) * 10} r="6" fill="var(--accent)" />
              )}
            </motion.g>
          </svg>
        </div>
      </div>
    </section>);

}