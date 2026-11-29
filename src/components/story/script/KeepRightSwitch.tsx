import { useState } from 'react';
import { motion } from 'framer-motion';
import { BusIcon, CarIcon, TruckIcon } from 'lucide-react';
import { useSound } from '../../../contexts/SoundContext';

const VEHICLES = [
{ Icon: CarIcon, delay: 0 },
{ Icon: BusIcon, delay: 1.2 },
{ Icon: TruckIcon, delay: 2.4 }];


export function KeepRightSwitch() {
  const { cue } = useSound();
  const [right, setRight] = useState(false);

  const flip = () => {
    cue('whoosh');
    setRight((r) => !r);
  };

  return (
    <section className="bg-s-bg px-6 py-28 text-s-fg md:px-16 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl leading-none md:text-7xl">Flip the country.</h2>
          <div role="radiogroup" aria-label="Side of the road" className="inline-flex rounded-full bg-s-surface p-1">
            {['1 Apr 1972 · Left', '2 Apr 1972 · Right'].map((label, i) => {
              const on = right === (i === 1);
              return (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => on || flip()}
                  className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${on ? 'bg-s-accent text-s-on-accent' : 'text-s-muted hover:text-s-fg'}`}>
                  
                  {label}
                </button>);

            })}
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[32px] bg-[#2b2f38] py-6">
          {[0, 1].map((lane) => {
            const active = right ? lane === 1 : lane === 0;
            return (
              <div key={lane} className="relative h-24 md:h-32">
                {active &&
                VEHICLES.map(({ Icon, delay }) =>
                <motion.span
                  key={`${right}-${delay}`}
                  initial={{ x: '-10vw' }}
                  animate={{ x: '110vw' }}
                  transition={{ duration: 3.6, delay, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 -translate-y-1/2 text-white">
                  
                      <Icon className="h-12 w-12 md:h-16 md:w-16" strokeWidth={1.5} />
                    </motion.span>
                )}
                {lane === 0 && <div className="absolute inset-x-6 -bottom-px border-b-4 border-dashed border-white/70" />}
              </div>);

          })}
        </div>
        <p className="mt-6 max-w-xl text-lg text-s-muted">
          {right ?
          'From 6 AM on 2 April 1972, every vehicle in Nigeria moved to the right. Same roads. New habits.' :
          'Until 1 April 1972, Nigeria drove on the left. Tap “Right” to switch every lane in the country.'}
        </p>
      </div>
    </section>);

}