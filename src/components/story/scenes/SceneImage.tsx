import { useRef, useState, useEffect } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SCROLL_SPRING } from '../../../utils/motion';

interface SceneImageProps {
  src: string;
  alt: string;
  lines: string[];
  kicker?: string;
  treatment?: 'archival' | 'sepia' | 'none';
  align?: 'center' | 'left';
  label?: string;
  fit?: 'cover' | 'contain';
  position?: 'top' | 'center' | 'bottom';
}

function Line({ p, i, n, text, align }: {p: MotionValue<number>;i: number;n: number;text: string;align: 'center' | 'left';}) {
  const seg = 1 / (n + 0.6);
  const a = seg * (i + 0.2);
  const b = a + seg * 0.35;
  const c = seg * (i + 0.95);
  const d = c + seg * 0.3;
  const last = i === n - 1;
  const opacity = useTransform(p, last ? [a, b] : [a, b, c, d], last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [a, b], [24, 0]);
  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-x-0 px-4 sm:px-8 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}
    >
      <div className={`max-w-4xl rounded-3xl bg-black/55 backdrop-blur-md px-6 py-5 sm:px-10 sm:py-7 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.8)] ${align === 'center' ? 'text-center' : 'text-left'}`}>
        <p className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12] text-white tracking-tight drop-shadow-md">
          {text}
        </p>
      </div>
    </motion.div>
  );
}

export function SceneImage({ src, alt, lines, kicker, treatment = 'none', align = 'center', label, fit = 'cover', position = 'center' }: SceneImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, SCROLL_SPRING);
  const scale = useTransform(p, [0, 1], [reduce ? 1 : 1.06, 1]);
  const cls = treatment === 'archival' ? 'archival' : treatment === 'sepia' ? 'sepia-img' : '';

  const posClass = position === 'top' ? 'object-top' : position === 'bottom' ? 'object-bottom' : 'object-center';

  return (
    <section ref={ref} className="relative" style={{ height: `${(lines.length + 1) * 75}vh` }}>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-[#07090e] text-white">
        {/* Ambient blurred backdrop for safe containment (disabled for transparent PNGs) */}
        {fit === 'contain' ? (
          <>
            {!imgSrc.endsWith('.png') && (
              <>
                <img
                  src={imgSrc}
                  alt=""
                  aria-hidden="true"
                  onError={() => setImgSrc('/images/stories/research-2000.jpg')}
                  className="absolute inset-0 h-full w-full object-cover blur-3xl opacity-35 scale-125 pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/40 z-0" />
              </>
            )}
            <motion.img
              src={imgSrc}
              alt={alt}
              decoding="async"
              loading="lazy"
              onError={() => setImgSrc('/images/stories/research-2000.jpg')}
              style={{ scale }}
              className={`relative z-[1] max-h-[82vh] sm:max-h-[88vh] w-auto max-w-[90vw] rounded-2xl object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 ${cls}`}
            />
          </>
        ) : (
          <>
            <motion.img
              src={imgSrc}
              alt={alt}
              decoding="async"
              loading="lazy"
              onError={() => setImgSrc('/images/stories/research-2000.jpg')}
              style={{ scale }}
              className={`absolute inset-0 h-full w-full object-cover ${posClass} ${cls}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />
          </>
        )}

        {kicker && (
          <p className="absolute left-6 top-20 z-10 font-mono text-[11px] uppercase tracking-[0.25em] text-white/75 md:left-16 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
            {kicker}
          </p>
        )}
        <div className={`absolute inset-0 z-10 flex items-center ${align === 'center' ? 'justify-center' : ''}`}>
          <div className="relative w-full">
            {lines.map((t, i) =>
              <Line key={t} p={p} i={i} n={lines.length} text={t} align={align} />
            )}
          </div>
        </div>
        <p className="absolute bottom-6 right-6 z-10 font-mono text-[10px] uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          {label || 'Archival Negative · Towncrier'}
        </p>
      </div>
    </section>
  );
}