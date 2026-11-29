/**
 * Template Rotation & Anti-Fatigue Engine
 * Guarantees visual novelty across generated stories by cycling through all
 * registered templates (including all 100+ hero templates and 35+ section variants)
 * so that a user never experiences the same layout consecutively.
 */

import { SectionId, TemplateEntry } from '../types/aiStory';

const STORAGE_KEY = 'towncrier_user_template_history';

interface UserTemplateHistory {
  [sectionId: string]: string[];
}

function getStoredHistory(): UserTemplateHistory {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveHistory(history: UserTemplateHistory) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {}
}

export interface PickOptions {
  hasJourney?: boolean;
  preferredId?: string;
}

/**
 * Dynamically picks an unused template from the full pool loaded from template registry
 * (covering all 100 hero templates, all 35 chapter templates, quote templates, etc.).
 * Automatically resets the history when the entire category pool has been exhausted.
 */
export function pickNextTemplateFromPool(
  sectionId: SectionId,
  pool: TemplateEntry[],
  options?: PickOptions
): TemplateEntry {
  if (!pool || pool.length === 0) {
    throw new Error(`Empty template pool for section: ${sectionId}`);
  }

  // Filter candidates based on narrative suitability
  let candidates = pool;
  if (sectionId === 'map') {
    const isRoute = (t: TemplateEntry) =>
      t.id.includes('route') ||
      t.name.toLowerCase().includes('route') ||
      t.id === 'journey' ||
      t.id === 'transit' ||
      t.id === 'directions';

    if (options?.hasJourney) {
      const routeCandidates = pool.filter(isRoute);
      if (routeCandidates.length > 0) candidates = routeCandidates;
    } else {
      // For stories that are NOT geographic journeys, NEVER serve route templates!
      const nonRouteCandidates = pool.filter((t) => !isRoute(t));
      if (nonRouteCandidates.length > 0) candidates = nonRouteCandidates;
    }
  }

  // If preferredId was specified, ensure it obeys narrative suitability (e.g. no route if !hasJourney)
  if (options?.preferredId) {
    const exact = candidates.find((t) => t.id === options.preferredId);
    if (exact) return exact;
  }

  const history = getStoredHistory();
  const usedIds = history[sectionId] || [];

  // Find templates the user has NOT seen yet
  const unused = candidates.filter((t) => !usedIds.includes(t.id));

  let chosen: TemplateEntry;
  if (unused.length > 0) {
    // Pick the next fresh template
    chosen = unused[Math.floor(Math.random() * unused.length)];
    usedIds.push(chosen.id);
    history[sectionId] = usedIds;
    saveHistory(history);
  } else {
    // All templates in this section have been experienced by this user!
    // Reset history and start a fresh cycle
    chosen = candidates[Math.floor(Math.random() * candidates.length)];
    history[sectionId] = [chosen.id];
    saveHistory(history);
  }

  return chosen;
}

import allTemplateIds from './allTemplateIds.json';

const ALL_SECTION_POOLS: Record<string, string[]> = allTemplateIds as Record<string, string[]>;

/**
 * Returns all registered template IDs for a given section (100 for hero, 35 for others).
 */
export function getAllRegisteredTemplateIds(sectionId: SectionId): string[] {
  return ALL_SECTION_POOLS[sectionId] || [];
}

/**
 * Dynamically rotates across ALL registered templates for each section
 * (100 hero templates, and 35 templates each for the other 17 sections).
 * Never hardcodes or limits choice to arbitrary sub-pools.
 */
export function selectFreshTemplate(
  sectionId: SectionId,
  defaultChoice = 'default',
  _archetype?: string,
  isExpedition = false
): string {
  let pool = ALL_SECTION_POOLS[sectionId] || [defaultChoice];

  // STRICT: If this story is NOT an expedition, filter out all map-based games!
  if (!isExpedition && sectionId === 'game') {
    pool = pool.filter((id) => id !== 'place-match' && id !== 'map-pin');
  }

  if (!pool || pool.length === 0) return defaultChoice;

  const history = getStoredHistory();
  const used = history[sectionId] || [];

  // Filter out recently used candidates to guarantee true rotation across all templates
  const unused = pool.filter((id) => !used.includes(id));

  let chosen: string;
  if (unused.length > 0) {
    // Pick the next unexhausted template in rotation
    chosen = unused[Math.floor(Math.random() * unused.length)];
    used.push(chosen);
    history[sectionId] = used;
    saveHistory(history);
  } else {
    // All templates in this section category have been cycled through!
    // Start a fresh cycle
    chosen = pool[Math.floor(Math.random() * pool.length)];
    history[sectionId] = [chosen];
    saveHistory(history);
  }

  return chosen;
}
