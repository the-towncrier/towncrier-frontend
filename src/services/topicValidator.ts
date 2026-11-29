/**
 * Topic validation and guardrails service for Towncrier AI Studio.
 * Ensures requested topics are genuine historical, cultural, biographical,
 * or documentary stories rather than arbitrary code requests, math, device support, or spam.
 */

import { analyzeTopicWithGemini, TopicAnalysisResult } from './geminiService';

export interface ValidationResult {
  isValid: boolean;
  reason?: string;
  cleanedTopic?: string;
  canonicalTitle?: string;
  archetype?: string;
  subjectContext?: string;
  imageSearchKeywords?: string[];
  requiresTransformation?: boolean;
  requiresPeopleDossier?: boolean;
  suggestions?: string[];
}

const DEFAULT_SUGGESTIONS = [
  "Funmilayo Ransome-Kuti & The Abeokuta Revolt",
  "The Aba Women's War of 1929",
  "FESTAC '77: The Global Black Arts Festival",
  "The Night Nigeria Became Independent (1960)",
  "Thomas Sankara & The Revolution of Burkina Faso",
  "The Golden Age of Highlife in Lagos",
  "The 1973 Currency Switch: From Pounds to Naira",
  "Mansa Musa: The Golden Caravan to Mecca",
];

const NON_STORY_PATTERNS = [
  /^(hi|hello|hey|test|testing|asdf|qwerty|1234|lol|ok|okay)\b/i,
  /\b(write|create|generate)\s+(code|python|javascript|typescript|html|css|sql|script|function|class|program)\b/i,
  /\b(how\s+to\s+(fix|repair|hack|crack|root|unlock|download))\b/i,
  /\b(debug|compile|syntax\s+error|terminal|command\s+line)\b/i,
  /\b(calculate|what\s+is\s+\d+|solve\s+for|algebra|math\s+problem)\b/i,
  /\b(buy|sell|price\s+of|crypto|bitcoin|forex\s+trading)\b/i,
  /\b(porn|xxx|nude|casino|betting|lottery)\b/i,
];

/**
 * Strips conversational filler like "tell me about", "story of", "who was"
 */
export function extractCoreTopic(input: string): string {
  let cleaned = input.trim();
  // Strip common conversational prompts
  cleaned = cleaned.replace(/^(the\s+)?(story\s+of|history\s+of|tell\s+me\s+about|documentary\s+about|who\s+was|what\s+happened\s+(in|at|during)|the\s+biography\s+of|a\s+story\s+about)\s+/i, '');
  cleaned = cleaned.replace(/^(please\s+|can\s+you\s+(tell|write)\s+about\s+)/i, '');
  cleaned = cleaned.trim();
  return cleaned || input.trim();
}

/**
 * Validates whether a user prompt represents a viable historical or cultural story using Gemini.
 */
export async function validateStoryTopic(input: string): Promise<ValidationResult> {
  const trimmed = input.trim();

  // 1. Minimum length check
  if (trimmed.length < 3) {
    return {
      isValid: false,
      reason: "Please enter a topic with at least 3 letters so Gangan can search the archives.",
      suggestions: DEFAULT_SUGGESTIONS.slice(0, 4),
    };
  }

  // 2. Check for non-story keyword patterns
  for (const pattern of NON_STORY_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        isValid: false,
        reason: "Towncrier is a living archive for real history, cultural revolutions, geography, and extraordinary human stories. This request doesn't match an archival story.",
        suggestions: DEFAULT_SUGGESTIONS.slice(0, 4),
      };
    }
  }

  const coreTopic = extractCoreTopic(trimmed);

  // 3. Gemini-powered semantic analysis & topic classification
  try {
    const analysis: TopicAnalysisResult | null = await analyzeTopicWithGemini(trimmed);
    if (analysis) {
      if (!analysis.isValid) {
        return {
          isValid: false,
          reason: analysis.reason || `Towncrier focuses on real African and global history, culture, and human stories.`,
          suggestions: analysis.suggestions || DEFAULT_SUGGESTIONS.slice(0, 4),
        };
      }

      return {
        isValid: true,
        cleanedTopic: trimmed,
        canonicalTitle: analysis.canonicalTitle || coreTopic,
        archetype: analysis.archetype,
        subjectContext: analysis.subjectContext,
        imageSearchKeywords: analysis.imageSearchKeywords,
        requiresTransformation: analysis.requiresTransformation,
        requiresPeopleDossier: analysis.requiresPeopleDossier,
      };
    }
  } catch (err) {
    console.warn('Gemini topic validation call failed, using heuristic fallback:', err);
  }

  // 4. Fallback heuristics if Gemini is offline
  return {
    isValid: true,
    cleanedTopic: trimmed,
    canonicalTitle: coreTopic,
  };
}
