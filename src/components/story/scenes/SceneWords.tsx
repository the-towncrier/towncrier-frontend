import { useRef } from 'react';
import { motion, MotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { SCROLL_SPRING } from '../../../utils/motion';

interface SceneWordsProps {
  text?: string;
  lines?: string[];
  accent?: string[];
  className?: string;
}

function Word({ p, i, n, word, hot }: {p: MotionValue<number>;i: number;n: number;word: string;hot: boolean;}) {
  const start = (i / n) * 0.8;
  const opacity = useTransform(p, [start, start + 0.8 / n + 0.06], [0.32, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.22em] tracking-[0.035em] sm:tracking-[0.045em] md:tracking-[0.055em] ${hot ? 'text-s-accent font-semibold' : ''}`}
    >
      {word}
    </motion.span>
  );
}

export function SceneWords({ text = '', lines: propLines, accent = [], className = '' }: SceneWordsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, SCROLL_SPRING);

  // If propLines provided, use them; otherwise if text has newlines split by newline; else single line
  const linesArray = propLines && propLines.length > 0 
    ? propLines 
    : text.includes('\n') 
      ? text.split('\n').filter(Boolean)
      : [text];

  // Flatten words for global index counter
  const parsedLines = linesArray.map((line) => line.trim().split(/\s+/).filter(Boolean));
  const totalWords = parsedLines.reduce((acc, l) => acc + l.length, 0);
  const hotSet = new Set(accent.map((w) => w.toLowerCase()));

  // Generous, prominent font sizing with breathable leading and relaxed letter spacing
  const sizeClass =
    totalWords <= 10
      ? 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[1.18] sm:leading-[1.24]'
      : totalWords <= 20
        ? 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.2] sm:leading-[1.26]'
        : 'text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.22] sm:leading-[1.28]';

  let globalWordIndex = 0;

  return (
    <section ref={ref} className={`relative h-[220vh] ${className}`}>
      <div className="sticky top-0 flex h-screen items-center px-6 sm:px-12 md:px-20 lg:px-28">
        <div className={`mx-auto max-w-6xl font-display tracking-[0.035em] sm:tracking-[0.045em] md:tracking-[0.055em] text-left ${sizeClass} space-y-3 sm:space-y-5 md:space-y-7`}>
          {parsedLines.map((lineWords, lineIdx) => (
            <p key={`line-${lineIdx}`} className="block">
              {lineWords.map((w) => {
                const currentIdx = globalWordIndex++;
                const isHot = hotSet.has(w.replace(/[^\w']/g, '').toLowerCase());
                return (
                  <Word
                    key={`w-${currentIdx}-${w}`}
                    p={p}
                    i={currentIdx}
                    n={Math.max(1, totalWords)}
                    word={w}
                    hot={isHot}
                  />
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}