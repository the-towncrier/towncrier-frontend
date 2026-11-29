import type { CSSProperties } from 'react';
import { StoryTheme } from '../types/story';

export function themeVars(t: Partial<StoryTheme>): CSSProperties {
  const v: Record<string, string> = {};
  if (t.bg) v['--bg'] = t.bg;
  if (t.fg) v['--fg'] = t.fg;
  if (t.accent) v['--accent'] = t.accent;
  if (t.muted) v['--muted'] = t.muted;
  if (t.surface) v['--surface'] = t.surface;
  if (t.onAccent) v['--on-accent'] = t.onAccent;
  return v as CSSProperties;
}