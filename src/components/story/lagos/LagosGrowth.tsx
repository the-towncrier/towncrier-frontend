import { motion } from 'framer-motion';
import { population } from '../../../data/lagos';

const MAX = 15;

export function LagosGrowth() {
  return (
    <section className="bg-[#0f131c] px-6 py-28 text-[#e8e9ec] md:px-16 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-5xl leading-none md:text-8xl">Then it grew. A lot.</h2>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-white/50">Urban population, millions · UN estimates</p>
        <div className="mt-14 flex h-[50vh] items-end gap-3 md:gap-6">
          {population.map((p, i) =>
          <div key={p.year} className="flex h-full flex-1 flex-col justify-end">
              <span className="mb-2 font-display text-2xl md:text-4xl">{p.m.toFixed(1)}</span>
              <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.3, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="origin-bottom rounded-t-[10px] bg-[#9db4f0]"
              style={{ height: `${p.m / MAX * 100}%` }} />
            
              <span className="mt-3 font-mono text-xs text-white/70">{p.year}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}