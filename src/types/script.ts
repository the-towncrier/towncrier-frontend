import { ClipFrame, Face, FactCard, GalleryItem, Stat, TimelineStop } from './story';
import { SoundscapeId } from '../utils/soundscapes';
import { GanganMood } from '../components/mascot/Gangan';

export type Treatment = 'archival' | 'sepia' | 'none';

export type SpecialScene = 'emu-scoreboard' | 'keep-right' | 'pyramid-builder' | 'dance-meter' | 'gold-scale';

export type ScriptScene =
  | { kind: 'words'; text: string; accent?: string[]; }
  | { kind: 'chapter'; id: string; number: string; title: string; kicker?: string; image?: string; tone?: 'accent' | 'dark' | 'surface'; imageClassName?: string; }
  | { kind: 'image'; src: string; alt: string; lines: string[]; kicker?: string; treatment?: Treatment; label?: string; align?: 'center' | 'left'; }
  | { kind: 'gallery'; title: string; items: GalleryItem[]; }
  | { kind: 'clip'; frames?: ClipFrame[]; videoSrc?: string; video?: string; label: string; treatment?: Treatment; }
  | { kind: 'quote'; quote: string; by: string; tone?: 'accent' | 'surface' | 'dark'; note?: string; speak?: boolean; audioSrc?: string; }
  | { kind: 'stats'; items: Stat[]; note?: string; tone?: 'accent' | 'surface' | 'dark'; }
  | { kind: 'timeline'; title: string; items: TimelineStop[]; treatment?: Treatment; }
  | { kind: 'people'; title: string; people: Face[]; note?: string; }
  | { kind: 'facts'; title?: string; items: FactCard[]; }
  | { kind: 'special'; component: SpecialScene; };

export type HeroVariant =
  | 'scoreboard'
  | 'woodcut'
  | 'caravan'
  | 'pyramid'
  | 'split-road'
  | 'editorial-portrait'
  | 'broadside'
  | 'cinematic-monument'
  | 'cultural-collage';

export interface ScriptHero {
  variant: HeroVariant;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string[];
  sub: string;
  treatment?: Treatment;
  quote?: string;
  quoteAuthor?: string;
  badge?: string;
  statBadge?: { value: string; label: string };
  scores?: { teamA: string; scoreA: string; teamB: string; scoreB: string };
}

export interface StoryScript {
  slug: string;
  soundscape: SoundscapeId;
  soundLabel: string;
  displayFont: string;
  mascotMood: GanganMood;
  hero: ScriptHero;
  closing: { line: string; sub?: string; };
  scenes: ScriptScene[];
}