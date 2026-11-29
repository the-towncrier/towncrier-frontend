import { useEffect, useState } from 'react';
import { TemplateEntry } from '../types/aiStory';
import { TemplateSectionMeta } from '../components/templates';

type State = {status: 'loading';} | {status: 'ready';templates: TemplateEntry[];} | {status: 'error';};

const cache = new Map<string, TemplateEntry[]>();

/** Downloads one section's templates on demand and caches them for the session. */
export function useTemplateSection(section: TemplateSectionMeta) {
  const cached = cache.get(section.id);
  const [state, setState] = useState<State>(cached ? { status: 'ready', templates: cached } : { status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const hit = cache.get(section.id);
    if (hit) {
      setState({ status: 'ready', templates: hit });
      return;
    }
    let live = true;
    setState({ status: 'loading' });
    section.
    load().
    then((templates) => {
      cache.set(section.id, templates);
      if (live) setState({ status: 'ready', templates });
    }).
    catch(() => live && setState({ status: 'error' }));
    return () => {
      live = false;
    };
  }, [section, attempt]);

  return { state, retry: () => setAttempt((a) => a + 1) };
}