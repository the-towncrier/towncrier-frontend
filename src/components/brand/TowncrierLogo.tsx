import { motion, useReducedMotion } from 'framer-motion';

interface MarkProps {
  className?: string;
  live?: boolean;
  rings?: 1 | 2;
}

/** The Ripple: one voice at the centre, the story travelling outward. */
export function TowncrierMark({ className = 'h-8 w-8', live = false, rings = 2 }: MarkProps) {
  const reduce = useReducedMotion();
  const pulse = live && !reduce;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none">
      <circle cx="20" cy="20" r="6.5" fill="currentColor" />
      <motion.circle
        cx="20"
        cy="20"
        r="12"
        stroke="currentColor"
        strokeWidth="3.2"
        animate={pulse ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
        transition={pulse ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }} />
      
      {rings === 2 &&
      <motion.path
        d="M20 2.5 A17.5 17.5 0 1 1 7.6 7.6"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        animate={pulse ? { opacity: [0.3, 1, 0.3] } : { opacity: live ? 1 : 0.35 }}
        transition={pulse ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 } : { duration: 0.2 }} />

      }
    </svg>);

}

interface WordmarkProps {
  className?: string;
  live?: boolean;
}

/** "t◉wncrier": the O in "town" is where every story starts. */
export function TowncrierWordmark({ className = 'text-2xl', live = false }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center font-tight font-extrabold leading-none tracking-[-0.055em] ${className}`}>
      <span>t</span>
      <TowncrierMark className="mx-[0.02em] h-[0.82em] w-[0.82em] translate-y-[0.07em]" live={live} />
      <span>wncrier</span>
      <span className="sr-only">Towncrier</span>
    </span>);

}