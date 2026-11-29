import { TemplateEntry } from '../../../types/aiStory';
import { GlossaryChips } from './GlossaryChips';
import { GlossaryTable } from './GlossaryTable';
import { GlossaryQuiz } from './GlossaryQuiz';
import { GlossaryTooltips } from './GlossaryTooltips';
import { GlossarySayIt } from './GlossarySayIt';
import { GlossaryCloud } from './GlossaryCloud';
import { GlossaryNotebook } from './GlossaryNotebook';
import { GlossarySearch } from './GlossarySearch';
import { GlossaryBlurReveal } from './GlossaryBlurReveal';
import { GlossaryOneWord } from './GlossaryOneWord';
import { GlossaryStickers } from './GlossaryStickers';
import { GlossarySplitView } from './GlossarySplitView';
import { GlossaryAskChat } from './GlossaryAskChat';
import { GlossaryTypeIt } from './GlossaryTypeIt';
import { GlossaryPoster } from './GlossaryPoster';
import { GlossaryEntry } from './GlossaryEntry';
import { GlossaryBookIndex } from './GlossaryBookIndex';
import { GlossaryAccordion } from './GlossaryAccordion';
import { GlossaryTrueFalse } from './GlossaryTrueFalse';
import { GlossaryRow } from './GlossaryRow';
import { GlossaryBento } from './GlossaryBento';
import { GlossaryInContext } from './GlossaryInContext';
import { GlossaryLearned } from './GlossaryLearned';
import { GlossaryTicker } from './GlossaryTicker';
import { GlossaryLadder } from './GlossaryLadder';

const f = (n: string) => `components/templates/glossary/${n}.tsx`;

export const glossaryMore: TemplateEntry[] = [
{ id: 'chips', name: 'Word chips', use: 'Any story; compact.', file: f('GlossaryChips'), Component: GlossaryChips },
{ id: 'table', name: 'Table', use: 'Reference and classrooms.', file: f('GlossaryTable'), Component: GlossaryTable },
{ id: 'quiz', name: 'Word quiz', use: 'Test vocabulary.', file: f('GlossaryQuiz'), Component: GlossaryQuiz },
{ id: 'tooltips', name: 'Tooltips', use: 'Light-touch definitions.', file: f('GlossaryTooltips'), Component: GlossaryTooltips },
{ id: 'say-it', name: 'Say it', use: 'Local names and languages.', file: f('GlossarySayIt'), Component: GlossarySayIt },
{ id: 'cloud', name: 'Word cloud', use: 'Visual, playful.', file: f('GlossaryCloud'), Component: GlossaryCloud },
{ id: 'notebook', name: 'Notebook', use: 'Students.', file: f('GlossaryNotebook'), Component: GlossaryNotebook },
{ id: 'search', name: 'Search', use: 'Long term lists.', file: f('GlossarySearch'), Component: GlossarySearch },
{ id: 'blur-reveal', name: 'Guess first', use: 'Active learning.', file: f('GlossaryBlurReveal'), Component: GlossaryBlurReveal },
{ id: 'one-word', name: 'One word', use: 'Few, important terms.', file: f('GlossaryOneWord'), Component: GlossaryOneWord },
{ id: 'stickers', name: 'Stickers', use: 'Kids and culture.', file: f('GlossaryStickers'), Component: GlossaryStickers },
{ id: 'split-view', name: 'Split view', use: 'Desktop reference.', file: f('GlossarySplitView'), Component: GlossarySplitView },
{ id: 'ask-chat', name: 'Ask Gangan', use: 'Conversational tone.', file: f('GlossaryAskChat'), Component: GlossaryAskChat },
{ id: 'type-it', name: 'Type it', use: 'Spelling practice.', file: f('GlossaryTypeIt'), Component: GlossaryTypeIt },
{ id: 'poster', name: 'Poster grid', use: 'Design-led, editorial.', file: f('GlossaryPoster'), Component: GlossaryPoster },
{ id: 'entry', name: 'Dictionary entry', use: 'Formal, scholarly.', file: f('GlossaryEntry'), Component: GlossaryEntry },
{ id: 'book-index', name: 'Book index', use: 'Long stories.', file: f('GlossaryBookIndex'), Component: GlossaryBookIndex },
{ id: 'accordion', name: 'Accordion', use: 'Mobile.', file: f('GlossaryAccordion'), Component: GlossaryAccordion },
{ id: 'true-false', name: 'True or false', use: 'Quick checks.', file: f('GlossaryTrueFalse'), Component: GlossaryTrueFalse },
{ id: 'row', name: 'Card row', use: 'Swipeable on mobile.', file: f('GlossaryRow'), Component: GlossaryRow },
{ id: 'bento', name: 'Bento', use: 'One key term plus support.', file: f('GlossaryBento'), Component: GlossaryBento },
{ id: 'in-context', name: 'In context', use: 'Show how words are used.', file: f('GlossaryInContext'), Component: GlossaryInContext },
{ id: 'learned', name: 'Word bank', use: 'Progress for learners.', file: f('GlossaryLearned'), Component: GlossaryLearned },
{ id: 'ticker', name: 'Ticker', use: 'Light, ambient.', file: f('GlossaryTicker'), Component: GlossaryTicker },
{ id: 'ladder', name: 'Staircase', use: 'Terms that build on each other.', file: f('GlossaryLadder'), Component: GlossaryLadder }];