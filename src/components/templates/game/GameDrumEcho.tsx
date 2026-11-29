import React, { useEffect, useRef, useState } from 'react';
import { LockIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const PADS = [
{ label: 'Dun', cls: 'bg-crier', on: 'bg-criersoft' },
{ label: 'Gan', cls: 'bg-crierlight', on: 'bg-white' },
{ label: 'Ka', cls: 'bg-tc-tomato', on: 'bg-white' },
{ label: 'Ta', cls: 'bg-criersoft', on: 'bg-white' }];


/** Gangan plays a pattern; drum it back. Each round unlocks a fact. */
export function GameDrumEcho({ story }: TemplateProps) {
  const [seq, setSeq] = useState<number[]>([]);
  const [input, setInput] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [phase, setPhase] = useState<'idle' | 'show' | 'play' | 'fail'>('idle');
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const show = (s: number[]) => {
    setPhase('show');
    s.forEach((p, i) => {
      timers.current.push(window.setTimeout(() => setLit(p), 300 + i * 550));
      timers.current.push(window.setTimeout(() => setLit(null), 300 + i * 550 + 350));
    });
    timers.current.push(window.setTimeout(() => {setPhase('play');setInput([]);}, 300 + s.length * 550));
  };
  const start = () => {const s = [Math.floor(Math.random() * 4)];setSeq(s);show(s);};
  const hit = (p: number) => {
    if (phase !== 'play') return;
    setLit(p);
    timers.current.push(window.setTimeout(() => setLit(null), 150));
    const next = [...input, p];
    if (seq[next.length - 1] !== p) {setPhase('fail');return;}
    setInput(next);
    if (next.length === seq.length) {
      const s = [...seq, Math.floor(Math.random() * 4)];
      setSeq(s);
      timers.current.push(window.setTimeout(() => show(s), 500));
    }
  };
  const level = Math.max(0, seq.length - 1);
  const unlocked = story.facts.slice(0, Math.min(level, story.facts.length));
  return (
    <section className="grid w-full gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-2 md:px-14 md:py-20">
      <div>
        <h2 className="font-anton text-5xl uppercase leading-[0.9] md:text-7xl">Drum it back</h2>
        <p className="mt-3 text-bone/65">{phase === 'show' ? 'Listen to Gangan…' : phase === 'play' ? 'Your turn!' : phase === 'fail' ? `Missed a beat. You reached level ${level}.` : 'Repeat the pattern to unlock facts.'}</p>
        <div className="mt-8 grid max-w-[360px] grid-cols-2 gap-3">
          {PADS.map((p, i) =>
          <button key={p.label} type="button" onClick={() => hit(i)} disabled={phase !== 'play'} className={`aspect-square rounded-full font-anton text-3xl uppercase text-ink transition-[background-color,transform] duration-100 active:scale-95 ${lit === i ? p.on : p.cls}`}>{p.label}</button>
          )}
        </div>
        {(phase === 'idle' || phase === 'fail') && <button type="button" onClick={start} className="mt-6 h-12 rounded-full bg-bone px-6 font-tight font-bold text-ink">{phase === 'fail' ? 'Try again' : 'Start'}</button>}
      </div>
      <div>
        <p className="font-mono text-xs text-criersoft">Facts unlocked · {unlocked.length}/{story.facts.length}</p>
        <ul className="mt-4 space-y-3">
          {story.facts.map((f, i) =>
          <li key={f.hook} className={`rounded-[18px] p-4 ${i < unlocked.length ? 'bg-crier text-white' : 'bg-char text-bone/25'}`}>{i < unlocked.length ? <><span className="font-bold">{f.hook}</span> {f.reveal}</> : <span className="inline-flex items-center gap-2"><LockIcon className="h-4 w-4" /> Locked</span>}</li>
          )}
        </ul>
      </div>
    </section>);

}