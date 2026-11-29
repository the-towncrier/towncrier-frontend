import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SCROLL_SPRING } from '../../../utils/motion';

interface FlowRevealProps {
  children: React.ReactNode;
  className?: string;
  /** How far (px) the content rises while entering. Keep it small. */
  drift?: number;
}

/** Calm, scroll-linked reveal: content fades and rises a short distance as it enters, then stays put. */
export function FlowReveal({ children, className = '', drift = 32 }: FlowRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.6'] });
  const p = useSpring(scrollYProgress, SCROLL_SPRING);
  const opacity = useTransform(p, [0, 1], [0, 1]);
  const y = useTransform(p, [0, 1], [drift, 0]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>);

}