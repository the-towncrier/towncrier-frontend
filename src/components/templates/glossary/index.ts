import { TemplateEntry } from '../../../types/aiStory';
import { GlossaryList } from './GlossaryList';
import { GlossaryDictionary } from './GlossaryDictionary';
import { GlossaryTabs } from './GlossaryTabs';
import { GlossaryAlphabet } from './GlossaryAlphabet';
import { GlossaryInline } from './GlossaryInline';
import { GlossaryFlashcards } from './GlossaryFlashcards';
import { GlossaryGangan } from './GlossaryGangan';
import { GlossaryCards } from './GlossaryCards';
import { GlossaryMatch } from './GlossaryMatch';
import { GlossaryHighlight } from './GlossaryHighlight';

const f = (n: string) => `components/templates/glossary/${n}.tsx`;

export const glossaryTemplates: TemplateEntry[] = [
{ id: 'list', name: 'Word list', use: 'Default glossary.', file: f('GlossaryList'), Component: GlossaryList },
{ id: 'dictionary', name: 'Dictionary page', use: 'Language and culture stories.', file: f('GlossaryDictionary'), Component: GlossaryDictionary },
{ id: 'tabs', name: 'Word stage', use: 'A few terms worth spotlighting.', file: f('GlossaryTabs'), Component: GlossaryTabs },
{ id: 'alphabet', name: 'A–Z', use: 'Long lists of terms.', file: f('GlossaryAlphabet'), Component: GlossaryAlphabet },
{ id: 'inline', name: 'Inline terms', use: 'Define words where they appear.', file: f('GlossaryInline'), Component: GlossaryInline },
{ id: 'flashcards', name: 'Flashcards', use: 'Classroom use.', file: f('GlossaryFlashcards'), Component: GlossaryFlashcards },
{ id: 'gangan', name: 'Ask Gangan', use: 'Younger readers.', file: f('GlossaryGangan'), Component: GlossaryGangan },
{ id: 'cards', name: 'Index cards', use: 'Mobile scroll rows.', file: f('GlossaryCards'), Component: GlossaryCards },
{ id: 'match', name: 'Match game', use: 'Check understanding.', file: f('GlossaryMatch'), Component: GlossaryMatch },
{ id: 'highlight', name: 'Word of the story', use: 'One term that unlocks the story.', file: f('GlossaryHighlight'), Component: GlossaryHighlight }];