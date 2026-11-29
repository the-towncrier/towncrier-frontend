import { SectionId, TemplateEntry } from '../../types/aiStory';

export interface TemplateSectionMeta {
  id: SectionId;
  name: string;
  description: string;
  /** Loads this section's templates on demand, so only the open section is downloaded. */
  load: () => Promise<TemplateEntry[]>;
}

/** Every story section, in reading order. Folder name = section id. Templates are code-split per section. */
export const templateSections: TemplateSectionMeta[] = [
{ id: 'hero', name: 'Hero', description: 'The first screen of a story: title, hook and key image.', load: async () => {const [a, b, c] = await Promise.all([import('./hero'), import('./hero/more'), import('./hero/collection')]);return [...a.heroTemplates, ...b.heroMore, ...c.heroCollection];} },
{ id: 'intro', name: 'Intro', description: 'The summary right after the hero: what this is and why read on.', load: async () => {const [a, b] = await Promise.all([import('./intro'), import('./intro/more')]);return [...a.introTemplates, ...b.introMore];} },
{ id: 'chapter', name: 'Chapter opener', description: 'Breaks between chapters that reset attention.', load: async () => {const [a, b] = await Promise.all([import('./chapter'), import('./chapter/more')]);return [...a.chapterTemplates, ...b.chapterMore];} },
{ id: 'prose', name: 'Story text', description: 'The narrative itself: paragraphs, set to be read.', load: async () => {const [a, b] = await Promise.all([import('./prose'), import('./prose/more')]);return [...a.proseTemplates, ...b.proseMore];} },
{ id: 'quote', name: 'Quote', description: 'Documented quotes or narration pulled out as a moment.', load: async () => {const [a, b] = await Promise.all([import('./quote'), import('./quote/more')]);return [...a.quoteTemplates, ...b.quoteMore];} },
{ id: 'image', name: 'Single image', description: 'One picture, given room to breathe.', load: async () => {const [a, b] = await Promise.all([import('./image'), import('./image/more')]);return [...a.imageTemplates, ...b.imageMore];} },
{ id: 'timeline', name: 'Timeline', description: 'How events unfolded, in order.', load: async () => {const [a, b] = await Promise.all([import('./timeline'), import('./timeline/more')]);return [...a.timelineTemplates, ...b.timelineMore];} },
{ id: 'stats', name: 'Stats', description: 'The numbers that make a story land.', load: async () => {const [a, b] = await Promise.all([import('./stats'), import('./stats/more')]);return [...a.statsTemplates, ...b.statsMore];} },
{ id: 'people', name: 'People', description: 'The cast of the story.', load: async () => {const [a, b] = await Promise.all([import('./people'), import('./people/more')]);return [...a.peopleTemplates, ...b.peopleMore];} },
{ id: 'gallery', name: 'Gallery', description: 'Photos and artwork, browsed.', load: async () => {const [a, b] = await Promise.all([import('./gallery'), import('./gallery/more')]);return [...a.galleryTemplates, ...b.galleryMore];} },
{ id: 'map', name: 'Map', description: 'Places and journeys, drawn as part of the artwork.', load: async () => {const [a, b] = await Promise.all([import('./map'), import('./map/more')]);return [...a.mapTemplates, ...b.mapMore];} },
{ id: 'compare', name: 'Then / Now', description: 'The same place or thing across time.', load: async () => {const [a, b] = await Promise.all([import('./compare'), import('./compare/more')]);return [...a.compareTemplates, ...b.compareMore];} },
{ id: 'facts', name: 'Facts', description: 'Surprising details, revealed.', load: async () => {const [a, b] = await Promise.all([import('./facts'), import('./facts/more')]);return [...a.factsTemplates, ...b.factsMore];} },
{ id: 'glossary', name: 'Glossary', description: 'Words a reader may not know, explained.', load: async () => {const [a, b] = await Promise.all([import('./glossary'), import('./glossary/more')]);return [...a.glossaryTemplates, ...b.glossaryMore];} },
{ id: 'media', name: 'Audio & video', description: 'Narration read aloud and picture slideshows.', load: async () => {const [a, b] = await Promise.all([import('./media'), import('./media/more')]);return [...a.mediaTemplates, ...b.mediaMore];} },
{ id: 'game', name: 'Games', description: 'Interactive moments that test and reward curiosity.', load: async () => {const [a, b] = await Promise.all([import('./game'), import('./game/more')]);return [...a.gameTemplates, ...b.gameMore];} },
{ id: 'legacy', name: 'Legacy', description: 'What changed because of this story, and what remains.', load: async () => {const [a, b] = await Promise.all([import('./legacy'), import('./legacy/more')]);return [...a.legacyTemplates, ...b.legacyMore];} },
{ id: 'ending', name: 'Ending', description: 'Where the story hands off: next, share, sources, support.', load: async () => {const [a, b] = await Promise.all([import('./ending'), import('./ending/more')]);return [...a.endingTemplates, ...b.endingMore];} }];