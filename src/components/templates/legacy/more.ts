import { TemplateEntry } from '../../../types/aiStory';
import { LegacyNumberedList } from './LegacyNumberedList';
import { LegacyBeforeAfter } from './LegacyBeforeAfter';
import { LegacyTimelineForward } from './LegacyTimelineForward';
import { LegacyQuoteClose } from './LegacyQuoteClose';
import { LegacyPlaques } from './LegacyPlaques';
import { LegacyThenNowList } from './LegacyThenNowList';
import { LegacyCarousel } from './LegacyCarousel';
import { LegacyMap } from './LegacyMap';
import { LegacyMonument } from './LegacyMonument';
import { LegacyGenerations } from './LegacyGenerations';
import { LegacyHeadlineFuture } from './LegacyHeadlineFuture';
import { LegacyInheritance } from './LegacyInheritance';
import { LegacyPhotoWall } from './LegacyPhotoWall';
import { LegacyBigWords } from './LegacyBigWords';
import { LegacyScorecard } from './LegacyScorecard';
import { LegacyQuestion } from './LegacyQuestion';
import { LegacyStack } from './LegacyStack';
import { LegacyVisit } from './LegacyVisit';
import { LegacyGanganLesson } from './LegacyGanganLesson';
import { LegacyTable } from './LegacyTable';
import { LegacyTree } from './LegacyTree';
import { LegacyCountUp } from './LegacyCountUp';
import { LegacyPostcardsHome } from './LegacyPostcardsHome';
import { LegacyLetter } from './LegacyLetter';
import { LegacyWordsToday } from './LegacyWordsToday';

const f = (n: string) => `components/templates/legacy/${n}.tsx`;

export const legacyMore: TemplateEntry[] = [
{ id: 'numbered-list', name: 'Numbered', use: 'Any story; clear and skimmable.', file: f('LegacyNumberedList'), Component: LegacyNumberedList },
{ id: 'before-after', name: 'Before / after', use: 'Clear turning points.', file: f('LegacyBeforeAfter'), Component: LegacyBeforeAfter },
{ id: 'timeline-forward', name: 'Echoes', use: 'Legacy over many years.', file: f('LegacyTimelineForward'), Component: LegacyTimelineForward },
{ id: 'quote-close', name: 'Quote, revisited', use: 'Stories with a famous line.', file: f('LegacyQuoteClose'), Component: LegacyQuoteClose },
{ id: 'plaques', name: 'Heritage plaques', use: 'Places and monuments.', file: f('LegacyPlaques'), Component: LegacyPlaques },
{ id: 'then-now-list', name: 'Then / now + list', use: 'Physical legacies.', file: f('LegacyThenNowList'), Component: LegacyThenNowList },
{ id: 'carousel', name: 'One at a time', use: 'Few, weighty legacies.', file: f('LegacyCarousel'), Component: LegacyCarousel },
{ id: 'map', name: 'Reach map', use: 'Influence across regions.', file: f('LegacyMap'), Component: LegacyMap },
{ id: 'monument', name: 'Monument', use: 'Solemn, memorial stories.', file: f('LegacyMonument'), Component: LegacyMonument },
{ id: 'generations', name: 'Generations', use: 'Long-ago stories.', file: f('LegacyGenerations'), Component: LegacyGenerations },
{ id: 'headline-future', name: 'Future headlines', use: 'News-flavoured legacy.', file: f('LegacyHeadlineFuture'), Component: LegacyHeadlineFuture },
{ id: 'inheritance', name: 'Inheritance', use: 'Cultural gifts and traditions.', file: f('LegacyInheritance'), Component: LegacyInheritance },
{ id: 'photo-wall', name: 'Photo wall', use: 'Image-rich stories.', file: f('LegacyPhotoWall'), Component: LegacyPhotoWall },
{ id: 'big-words', name: 'Big words', use: 'Bold, typographic close.', file: f('LegacyBigWords'), Component: LegacyBigWords },
{ id: 'scorecard', name: 'Impact report', use: 'Analytical tone.', file: f('LegacyScorecard'), Component: LegacyScorecard },
{ id: 'question', name: 'What if?', use: 'Make the reader feel the absence.', file: f('LegacyQuestion'), Component: LegacyQuestion },
{ id: 'stack', name: 'Layers', use: 'Scroll-driven close.', file: f('LegacyStack'), Component: LegacyStack },
{ id: 'visit', name: 'Visit it', use: 'Places readers can go.', file: f('LegacyVisit'), Component: LegacyVisit },
{ id: 'gangan-lesson', name: 'Gangan’s lesson', use: 'Younger readers.', file: f('LegacyGanganLesson'), Component: LegacyGanganLesson },
{ id: 'table', name: 'Table', use: 'Reference and classrooms.', file: f('LegacyTable'), Component: LegacyTable },
{ id: 'tree', name: 'Tree', use: 'One cause, many outcomes.', file: f('LegacyTree'), Component: LegacyTree },
{ id: 'count-up', name: 'Years later', use: 'Long time spans.', file: f('LegacyCountUp'), Component: LegacyCountUp },
{ id: 'pinboard', name: 'Pinboard', use: 'Warm, community stories.', file: f('LegacyPostcardsHome'), Component: LegacyPostcardsHome },
{ id: 'letter', name: 'Dear reader', use: 'Warm, personal close.', file: f('LegacyLetter'), Component: LegacyLetter },
{ id: 'words-today', name: 'Still said today', use: 'Language and naming legacies.', file: f('LegacyWordsToday'), Component: LegacyWordsToday }];