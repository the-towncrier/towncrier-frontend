/**
 * Gemini AI Narrative Synthesis Service for Towncrier AI Studio
 * Uses Google Gemini 1.5/2.0 Flash to generate deeply researched,
 * slot-sensitive historical storytelling scripts matching the Towncrier standard.
 */

import { AiStory } from '../types/aiStory';
import { apiUrl } from '../lib/api';

export interface GeminiStoryPayload {
  title: string;
  short: string;
  kicker: string;
  period: string;
  year: string;
  place: string;
  hook: string;
  summary: string;
  chapters: { title: string; body: string }[];
  quote: { text: string; by: string; note: string };
  timeline: { year: string; title: string; body: string }[];
  stats: { value: string; label: string }[];
  people: { name: string; role: string; line: string }[];
  facts: { hook: string; reveal: string }[];
  claims: { text: string; real: boolean; why: string }[];
  body: string[];
  takeaways: string[];
  terms: { term: string; meaning: string }[];
  legacy: { title: string; body: string; when: string }[];
  quiz: { q: string; options: string[]; answer: number; why: string }[];
  mediaTranscript: string[];
  imageSearchKeywords?: string[];
  hasJourney?: boolean;
  journeyStops?: { name: string; note: string; x: number; y: number }[];
  hasContrast?: boolean;
}

export interface TopicAnalysisResult {
  isValid: boolean;
  reason?: string;
  canonicalTitle: string;
  archetype:
    | 'geography_nature'
    | 'biography_pioneer'
    | 'movement_revolution'
    | 'cultural_renaissance'
    | 'ancient_empire'
    | 'civic_epoch'
    | 'sports_epic'
    | 'bizarre_spectacle';
  subjectContext: string;
  imageSearchKeywords: string[];
  requiresTransformation: boolean;
  requiresPeopleDossier: boolean;
  suggestions?: string[];
}

/**
 * Validates and classifies a user prompt using Gemini's semantic reasoning
 */
export async function analyzeTopicWithGemini(topic: string): Promise<TopicAnalysisResult | null> {
  try {
    const proxyRes = await fetch(apiUrl('/api/stories/topic-analysis/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
      signal: AbortSignal.timeout(25000),
    });

    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data?.analysis?.canonicalTitle) {
        return data.analysis as TopicAnalysisResult;
      }
    }
  } catch {}

  return null;
}

/**
 * Prompts Gemini with strict visual-slot length budgets so text fits into card designs cleanly.
 */
export async function synthesizeStoryWithGemini(
  topic: string,
  contextExtract = ''
): Promise<GeminiStoryPayload | null> {
  try {
    const proxyRes = await fetch(apiUrl('/api/stories/synthesis/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, context_extract: contextExtract }),
      // Must exceed the backend's own 50s model failover budget
      signal: AbortSignal.timeout(55000),
    });

    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data?.story?.title && data?.story?.chapters?.length > 0) {
        return data.story as GeminiStoryPayload;
      }
    }
  } catch {}

  return null;
}
