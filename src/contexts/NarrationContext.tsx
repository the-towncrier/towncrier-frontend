import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { claimSpeech, releaseSpeech, cancelSpeech, speakText, speechSupported, SpeechOwner } from '../utils/speech';

export interface NarrationContextValue {
  supported: boolean;
  playing: boolean;
  t: number;
  progress: number;
  index: number;
  lines: string[];
  rate: number;
  setRate: (rate: number) => void;
  toggle: () => void;
  seek: (progress: number) => void;
}

const NarrationContext = createContext<NarrationContextValue | null>(null);

export function useNarration() {
  return useContext(NarrationContext);
}

interface NarrationProviderProps {
  lines: string[];
  seconds?: number;
  children: React.ReactNode;
}

export function NarrationProvider({ lines, seconds = 60, children }: NarrationProviderProps) {
  const supported = speechSupported();
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [rate, setRateState] = useState(1);
  const [t, setT] = useState(0);

  const activeOwnerRef = useRef<SpeechOwner | null>(null);
  const linesRef = useRef(lines);
  linesRef.current = lines;
  const indexRef = useRef(index);
  indexRef.current = index;
  const rateRef = useRef(rate);
  rateRef.current = rate;
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const stopPlayback = useCallback(() => {
    playingRef.current = false; // Set ref immediately so onEnd callbacks don't advance
    cancelSpeech();
    if (activeOwnerRef.current) {
      releaseSpeech(activeOwnerRef.current);
      activeOwnerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const speakCurrentLine = useCallback((lineIdx: number) => {
    if (!supported || lineIdx >= linesRef.current.length) {
      setPlaying(false);
      return;
    }

    const owner: SpeechOwner = {
      stop: () => {
        setPlaying(false);
      },
    };
    activeOwnerRef.current = owner;
    claimSpeech(owner);

    speakText(linesRef.current[lineIdx], {
      rate: rateRef.current,
      onEnd: () => {
        if (!playingRef.current) return;
        if (lineIdx + 1 < linesRef.current.length) {
          setIndex(lineIdx + 1);
          speakCurrentLine(lineIdx + 1);
        } else {
          setPlaying(false);
        }
      },
    });
  }, [supported]);

  const toggle = useCallback(() => {
    if (playing) {
      stopPlayback();
    } else {
      const startIdx = indexRef.current >= linesRef.current.length ? 0 : indexRef.current;
      setIndex(startIdx);
      setPlaying(true);
      speakCurrentLine(startIdx);
    }
  }, [playing, speakCurrentLine, stopPlayback]);

  const seek = useCallback((progressFraction: number) => {
    const targetIdx = Math.min(
      linesRef.current.length - 1,
      Math.max(0, Math.floor(progressFraction * linesRef.current.length))
    );
    setIndex(targetIdx);
    setT(progressFraction * seconds);
    if (playingRef.current) {
      cancelSpeech();
      speakCurrentLine(targetIdx);
    }
  }, [seconds, speakCurrentLine]);

  const setRate = useCallback((newRate: number) => {
    setRateState(newRate);
    rateRef.current = newRate;
    if (playingRef.current) {
      cancelSpeech();
      speakCurrentLine(indexRef.current);
    }
  }, [speakCurrentLine]);

  // Timer clock sync for UI progress
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setT((prev) => {
        if (prev + 0.25 >= seconds) {
          return seconds;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => clearInterval(interval);
  }, [playing, seconds]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  const progress = lines.length > 0 ? (index + 1) / lines.length : t / seconds;

  return (
    <NarrationContext.Provider
      value={{
        supported,
        playing,
        t,
        progress,
        index,
        lines,
        rate,
        setRate,
        toggle,
        seek,
      }}
    >
      {children}
    </NarrationContext.Provider>
  );
}
