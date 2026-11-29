import React, { useEffect, useRef, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Scratch the yellow panel to uncover a fact. */
export function GameScratchCard({ story }: TemplateProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const down = useRef(false);
  const f = story.facts[i % story.facts.length];

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    c.width = c.offsetWidth;
    c.height = c.offsetHeight;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#ffd23d';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#0f131c';
    ctx.font = 'bold 18px "Inter Tight", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here', c.width / 2, c.height / 2 + 6);
  }, [i, done]);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!down.current) return;
    const c = e.currentTarget;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const r = c.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 26, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <section className="flex w-full flex-col items-center bg-crier px-6 py-16 text-center md:py-20">
      <h2 className="font-anton text-5xl uppercase text-white">Scratch a fact</h2>
      <div className="relative mt-8 w-full max-w-xl overflow-hidden rounded-[24px] bg-white p-8 text-left">
        <p className="font-tight text-2xl font-bold text-ink">{f.hook}</p>
        <p className="mt-2 text-stone">{f.reveal}</p>
        {!done &&
        <canvas ref={canvas} aria-label="Scratch panel" className="absolute inset-0 h-full w-full cursor-pointer touch-none" onPointerDown={(e) => {down.current = true;scratch(e);}} onPointerUp={() => {down.current = false;}} onPointerLeave={() => {down.current = false;}} onPointerMove={scratch} />
        }
      </div>
      <div className="mt-6 flex gap-3">
        {!done && <button type="button" onClick={() => setDone(true)} className="h-12 rounded-full bg-white/15 px-5 font-tight font-bold text-white">Reveal</button>}
        <button type="button" onClick={() => {setDone(false);setI((x) => x + 1);}} className="h-12 rounded-full bg-tc-sun px-6 font-tight font-bold text-ink">New card</button>
      </div>
    </section>);

}