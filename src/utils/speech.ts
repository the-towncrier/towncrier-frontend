/** Thin wrapper around the browser's speech synthesis, so only one thing narrates at a time. */

export interface SpeechOwner {
  stop: () => void;
}

let owner: SpeechOwner | null = null;

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/** Become the active narrator; whoever was speaking before is told to stop. */
export function claimSpeech(next: SpeechOwner) {
  if (owner && owner !== next) owner.stop();
  owner = next;
}

export function releaseSpeech(o: SpeechOwner) {
  if (owner === o) owner = null;
}

export function cancelSpeech() {
  if (speechSupported()) window.speechSynthesis.cancel();
}

interface SpeakOptions {
  rate?: number;
  onBoundary?: (charIndex: number) => void;
  onEnd?: () => void;
}

/** Speak one piece of text. onEnd fires on finish or error. */
export function speakText(text: string, { rate = 1, onBoundary, onEnd }: SpeakOptions = {}) {
  if (!speechSupported()) {
    onEnd?.();
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate;
  u.onboundary = (e) => onBoundary?.(e.charIndex);
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
}

/** Rough reading time for the no-speech fallback. */
export function estimateMs(text: string, rate = 1) {
  return Math.max(1800, text.split(/\s+/).length / 2.6 * 1000) / rate;
}