import { TemplateEntry } from '../../../types/aiStory';
import { ProseNumbered } from './ProseNumbered';
import { ProseBookPage } from './ProseBookPage';
import { ProseFocusScroll } from './ProseFocusScroll';
import { ProsePullQuoteBreak } from './ProsePullQuoteBreak';
import { ProseFactSidebar } from './ProseFactSidebar';
import { ProseYearRail } from './ProseYearRail';
import { ProseGanganTells } from './ProseGanganTells';
import { ProseLetter } from './ProseLetter';
import { ProseBands } from './ProseBands';
import { ProseTextSize } from './ProseTextSize';
import { ProseNightMode } from './ProseNightMode';
import { ProseProgress } from './ProseProgress';
import { ProseFootnotes } from './ProseFootnotes';
import { ProseFloatImages } from './ProseFloatImages';
import { ProseLeadThenColumns } from './ProseLeadThenColumns';
import { ProseStepThrough } from './ProseStepThrough';
import { ProseScroll } from './ProseScroll';
import { ProseKids } from './ProseKids';
import { ProseInShort } from './ProseInShort';
import { ProseByChapter } from './ProseByChapter';
import { ProseVerse } from './ProseVerse';
import { ProseNewsprint } from './ProseNewsprint';
import { ProseKeySentence } from './ProseKeySentence';
import { ProseWideImage } from './ProseWideImage';
import { ProseCardStack } from './ProseCardStack';

const f = (n: string) => `components/templates/prose/${n}.tsx`;

export const proseMore: TemplateEntry[] = [
{ id: 'numbered', name: 'Numbered', use: 'Classrooms; easy to cite.', file: f('ProseNumbered'), Component: ProseNumbered },
{ id: 'book-page', name: 'Book page', use: 'Literary, legend stories.', file: f('ProseBookPage'), Component: ProseBookPage },
{ id: 'focus-scroll', name: 'Scroll focus', use: 'Short, dramatic passages.', file: f('ProseFocusScroll'), Component: ProseFocusScroll },
{ id: 'pull-quote-break', name: 'Pull-quote break', use: 'Long reads with a key line.', file: f('ProsePullQuoteBreak'), Component: ProsePullQuoteBreak },
{ id: 'fact-sidebar', name: 'Fact sidebar', use: 'Reference-heavy stories.', file: f('ProseFactSidebar'), Component: ProseFactSidebar },
{ id: 'year-rail', name: 'Year rail', use: 'Chronological narratives.', file: f('ProseYearRail'), Component: ProseYearRail },
{ id: 'gangan-tells', name: 'Gangan tells it', use: 'Younger readers.', file: f('ProseGanganTells'), Component: ProseGanganTells },
{ id: 'letter', name: 'Letter', use: 'Personal, intimate tone.', file: f('ProseLetter'), Component: ProseLetter },
{ id: 'bands', name: 'Colour bands', use: 'Short paragraphs, bold rhythm.', file: f('ProseBands'), Component: ProseBands },
{ id: 'text-size', name: 'Text size', use: 'Accessibility; older readers.', file: f('ProseTextSize'), Component: ProseTextSize },
{ id: 'night-mode', name: 'Day / night', use: 'Bedtime and long reads.', file: f('ProseNightMode'), Component: ProseNightMode },
{ id: 'progress', name: 'Progress bar', use: 'Long sections.', file: f('ProseProgress'), Component: ProseProgress },
{ id: 'footnotes', name: 'Footnotes', use: 'Show sources; builds trust.', file: f('ProseFootnotes'), Component: ProseFootnotes },
{ id: 'float-images', name: 'Floating images', use: 'Magazine features.', file: f('ProseFloatImages'), Component: ProseFloatImages },
{ id: 'lead-columns', name: 'Lead + columns', use: 'Editorial long reads.', file: f('ProseLeadThenColumns'), Component: ProseLeadThenColumns },
{ id: 'step-through', name: 'Page turner', use: 'Mobile; one idea at a time.', file: f('ProseStepThrough'), Component: ProseStepThrough },
{ id: 'scroll', name: 'Parchment scroll', use: 'Legends, decrees and kingdoms.', file: f('ProseScroll'), Component: ProseScroll },
{ id: 'kids', name: 'Early readers', use: 'Children’s stories.', file: f('ProseKids'), Component: ProseKids },
{ id: 'in-short', name: 'In short', use: 'Skimmers and study notes.', file: f('ProseInShort'), Component: ProseInShort },
{ id: 'by-chapter', name: 'By chapter', use: 'Long stories, read in parts.', file: f('ProseByChapter'), Component: ProseByChapter },
{ id: 'verse', name: 'Verse', use: 'Oral history and griot tales.', file: f('ProseVerse'), Component: ProseVerse },
{ id: 'newsprint', name: 'Newsprint', use: 'News events.', file: f('ProseNewsprint'), Component: ProseNewsprint },
{ id: 'key-sentence', name: 'Key sentences', use: 'Skimmable explainers.', file: f('ProseKeySentence'), Component: ProseKeySentence },
{ id: 'wide-image', name: 'Wide image break', use: 'Text with one strong image.', file: f('ProseWideImage'), Component: ProseWideImage },
{ id: 'card-stack', name: 'Card stack', use: 'Scroll-driven storytelling.', file: f('ProseCardStack'), Component: ProseCardStack }];