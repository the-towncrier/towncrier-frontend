import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Spin the wheel; it lands on a fact, a person or a date. */
export function GameSpinWheel({ story }: TemplateProps) {
  const slices = [
  ...story.facts.slice(0, 3).map((f) => ({ label: 'Fact', title: f.hook, body: f.reveal })),
  ...story.people.slice(0, 2).map((p) => ({ label: 'Person', title: p.name, body: p.line })),
  ...story.timeline.slice(0, 3).map((e) => ({ label: e.year, title: e.title, body: e.body }))];

  const n = slices.length;
  const [rot, setRot] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const spin = () => {
    if (spinning) return;
    const target = Math.floor(Math.random() * n);
    const next = rot + 1440 + (360 - target * 360 / n - rot % 360) - 180 / n;
    setSpinning(true);
    setResult(null);
    setRot(next);
    window.setTimeout(() => {setSpinning(false);setResult(target);}, 1800);
  };
  const colours = ['#1f3c88', '#ffd23d', '#9db4f0', '#16296b'];
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-16 md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[400px]">
        <span className="absolute left-1/2 top-[-6px] z-10 h-0 w-0 -translate-x-1/2 border-x-[14px] border-t-[24px] border-x-transparent border-t-ink" aria-hidden />
        <motion.svg viewBox="-50 -50 100 100" animate={{ rotate: rot }} transition={{ duration: 1.8, ease: [0.17, 0.67, 0.2, 1] }} className="h-full w-full">
          {slices.map((s, i) => {
            const a0 = i / n * Math.PI * 2 - Math.PI / 2;
            const a1 = (i + 1) / n * Math.PI * 2 - Math.PI / 2;
            const am = (a0 + a1) / 2;
            return (
              <g key={i}>
                <path d={`M0 0 L${Math.cos(a0) * 48} ${Math.sin(a0) * 48} A48 48 0 0 1 ${Math.cos(a1) * 48} ${Math.sin(a1) * 48} Z`} fill={colours[i % colours.length]} stroke="#fff" strokeWidth="0.6" />
                <text x={Math.cos(am) * 30} y={Math.sin(am) * 30} fill={i % colours.length === 1 || i % colours.length === 2 ? '#0f131c' : '#fff'} fontSize="5" fontWeight="700" textAnchor="middle" dominantBaseline="middle" transform={`rotate(${am * 180 / Math.PI + 90} ${Math.cos(am) * 30} ${Math.sin(am) * 30})`}>{s.label}</text>
              </g>);

          })}
          <circle r="7" fill="#fff" />
        </motion.svg>
      </div>
      <div>
        <h2 className="font-anton text-5xl uppercase leading-none text-crier md:text-7xl">Spin the story</h2>
        <div className="mt-6 min-h-[140px] rounded-[22px] bg-white p-6" aria-live="polite">
          {result !== null ? <><p className="font-mono text-xs text-crier">{slices[result].label}</p><p className="font-tight text-2xl font-bold text-ink">{slices[result].title}</p><p className="mt-1 text-stone">{slices[result].body}</p></> : <p className="text-stone">{spinning ? 'Round and round…' : 'Spin to land on something from the story.'}</p>}
        </div>
        <button type="button" onClick={spin} disabled={spinning} className="mt-5 h-14 rounded-full bg-crier px-8 font-tight text-lg font-bold text-white disabled:opacity-60">Spin</button>
      </div>
    </section>);

}