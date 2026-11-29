import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gangan, GanganMood } from './Gangan';
import { SpeechBubble } from './SpeechBubble';
import { useSound } from '../../contexts/SoundContext';

interface TalkingGanganProps {
  lines: string[];
  size?: number;
  mood?: GanganMood;
  /** Where the bubble sits relative to Gangan. */
  bubble?: 'top' | 'right';
  /** Start with the bubble visible. */
  open?: boolean;
  bubbleClassName?: string;
  className?: string;
}

/** Gangan with a speech bubble. Every tap swaps in a new line. */
export function TalkingGangan({ lines, size = 140, mood = 'happy', bubble = 'top', open = true, bubbleClassName = 'w-60', className = '' }: TalkingGanganProps) {
  const { cue } = useSound();
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(open);
  const [bounce, setBounce] = useState(false);
  const timer = useRef<number>();

  const tap = () => {
    cue('pop');
    setIdx((i) => show ? (i + 1) % lines.length : i);
    setShow(true);
    setBounce(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setBounce(false), 600);
  };

  const bubbleEl =
  <AnimatePresence mode="wait">
      {show &&
    <motion.div
      key={idx}
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
      className={`${bubbleClassName} ${bubble === 'top' ? 'mb-3 origin-bottom' : 'mb-8 origin-bottom-left'}`}>
      
          <SpeechBubble tail={bubble === 'top' ? 'bottom' : 'left'}>{lines[idx]}</SpeechBubble>
        </motion.div>
    }
    </AnimatePresence>;


  return (
    <div className={`flex ${bubble === 'top' ? 'flex-col items-center' : 'items-end gap-1'} ${className}`}>
      {bubble === 'top' && <div className="flex min-h-[84px] items-end">{bubbleEl}</div>}
      <Gangan size={size} mood={bounce ? 'excited' : mood} talking={bounce} onTap={tap} label="Gangan. Tap for a new line" />
      {bubble === 'right' && bubbleEl}
    </div>);

}