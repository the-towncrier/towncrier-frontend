import { StoryAccent } from '../types/aiStory';

interface AccentClasses {
  /** Solid fill. */
  bg: string;
  /** Text that sits on the solid fill. */
  on: string;
  /** Accent text that reads on dark backgrounds. */
  onDark: string;
  /** Accent text that reads on light backgrounds. */
  onLight: string;
  border: string;
  /** Hover fill plus readable text, for interactive rows. */
  hover: string;
  hex: string;
}

/** Literal class names per accent, so Tailwind can see every one. */
export const ACCENTS: Record<StoryAccent, AccentClasses> = {
  crier: { bg: 'bg-crier', on: 'text-white', onDark: 'text-criersoft', onLight: 'text-crier', border: 'border-crier', hover: 'hover:bg-crier hover:text-white', hex: '#1f3c88' },
  sun: { bg: 'bg-tc-sun', on: 'text-ink', onDark: 'text-tc-sun', onLight: 'text-[#9a7300]', border: 'border-tc-sun', hover: 'hover:bg-tc-sun hover:text-ink', hex: '#ffd23d' },
  volt: { bg: 'bg-tc-volt', on: 'text-white', onDark: 'text-criersoft', onLight: 'text-tc-volt', border: 'border-tc-volt', hover: 'hover:bg-tc-volt hover:text-white', hex: '#2b45ff' },
  tomato: { bg: 'bg-tc-tomato', on: 'text-ink', onDark: 'text-tc-tomato', onLight: 'text-[#c8331a]', border: 'border-tc-tomato', hover: 'hover:bg-tc-tomato hover:text-ink', hex: '#ff4b2b' },
  lilac: { bg: 'bg-tc-lilac', on: 'text-ink', onDark: 'text-tc-lilac', onLight: 'text-[#5b3fc4]', border: 'border-tc-lilac', hover: 'hover:bg-tc-lilac hover:text-ink', hex: '#cdb8ff' },
  leaf: { bg: 'bg-tc-leaf', on: 'text-white', onDark: 'text-[#5fd39b]', onLight: 'text-tc-leaf', border: 'border-tc-leaf', hover: 'hover:bg-tc-leaf hover:text-white', hex: '#127a4b' }
};

export function initials(name: string) {
  return name.
  split(' ').
  filter((w) => /^[A-Z]/.test(w)).
  slice(0, 2).
  map((w) => w[0]).
  join('');
}