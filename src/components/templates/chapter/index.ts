import { TemplateEntry } from '../../../types/aiStory';
import { ChapterFullImage } from './ChapterFullImage';
import { ChapterQuestion } from './ChapterQuestion';
import { ChapterGangan } from './ChapterGangan';
import { ChapterSplitColor } from './ChapterSplitColor';
import { ChapterRule } from './ChapterRule';
import { ChapterFloatingCard } from './ChapterFloatingCard';
import { ChapterStamp } from './ChapterStamp';
import { ChapterClapper } from './ChapterClapper';
import { ChapterYear } from './ChapterYear';
import { ChapterMarquee } from './ChapterMarquee';
import { ChapterNumeral } from './ChapterNumeral';
import { ChapterSideImage } from './ChapterSideImage';
import { ChapterIndex } from './ChapterIndex';
import { ChapterBand } from './ChapterBand';
import { ChapterOverlap } from './ChapterOverlap';
import { ChapterDropCap } from './ChapterDropCap';
import { ChapterProgress } from './ChapterProgress';
import { ChapterPolaroid } from './ChapterPolaroid';
import { ChapterVertical } from './ChapterVertical';
import { ChapterLedger } from './ChapterLedger';

const f = (n: string) => `components/templates/chapter/${n}.tsx`;

export const chapterTemplates: TemplateEntry[] = [
{ id: 'side-image', name: 'Side image', use: 'The everyday default with authentic photography.', file: f('ChapterSideImage'), Component: ChapterSideImage },
{ id: 'full-image', name: 'Full image', use: 'Chapters with a strong photo.', file: 'components/templates/chapter/ChapterFullImage.tsx', Component: ChapterFullImage },
{ id: 'numeral', name: 'Big numeral', use: 'Dramatic act breaks.', file: f('ChapterNumeral'), Component: ChapterNumeral },
{ id: 'index', name: 'Contents', use: 'Long stories; shows where you are.', file: f('ChapterIndex'), Component: ChapterIndex },
{ id: 'band', name: 'Band', use: 'A loud pause between long reads.', file: f('ChapterBand'), Component: ChapterBand },
{ id: 'overlap', name: 'Overlap', use: 'Wide landscape photos.', file: f('ChapterOverlap'), Component: ChapterOverlap },
{ id: 'drop-cap', name: 'Drop cap', use: 'Narrative, book-like chapters.', file: f('ChapterDropCap'), Component: ChapterDropCap },
{ id: 'progress', name: 'Progress', use: 'Journeys and sequences.', file: f('ChapterProgress'), Component: ChapterProgress },
{ id: 'polaroid', name: 'Polaroid', use: 'Personal, people-led chapters.', file: f('ChapterPolaroid'), Component: ChapterPolaroid },
{ id: 'vertical', name: 'Vertical label', use: 'Moody or mysterious chapters.', file: f('ChapterVertical'), Component: ChapterVertical },
{ id: 'ledger', name: 'Ledger', use: 'Evidence-heavy, documentary chapters.', file: f('ChapterLedger'), Component: ChapterLedger },
{ id: 'full-image', name: 'Full image', use: 'Chapters with a strong photo.', file: 'components/templates/chapter/ChapterFullImage.tsx', Component: ChapterFullImage },
{ id: 'question', name: 'Question', use: 'Mysteries and explainers.', file: 'components/templates/chapter/ChapterQuestion.tsx', Component: ChapterQuestion },
{ id: 'gangan', name: 'Gangan intro', use: 'Younger readers.', file: 'components/templates/chapter/ChapterGangan.tsx', Component: ChapterGangan },
{ id: 'split-color', name: 'Split colour', use: 'Bold, poster-like breaks.', file: 'components/templates/chapter/ChapterSplitColor.tsx', Component: ChapterSplitColor },
{ id: 'rule', name: 'Hairline', use: 'Quiet, literary stories.', file: 'components/templates/chapter/ChapterRule.tsx', Component: ChapterRule },
{ id: 'floating-card', name: 'Floating card', use: 'Image-led chapters.', file: 'components/templates/chapter/ChapterFloatingCard.tsx', Component: ChapterFloatingCard },
{ id: 'stamp', name: 'Stamp', use: 'Archive and investigation stories.', file: 'components/templates/chapter/ChapterStamp.tsx', Component: ChapterStamp },
{ id: 'clapper', name: 'Clapperboard', use: 'Film, media and drama.', file: 'components/templates/chapter/ChapterClapper.tsx', Component: ChapterClapper },
{ id: 'year', name: 'Dated', use: 'When each chapter has a date.', file: 'components/templates/chapter/ChapterYear.tsx', Component: ChapterYear },
{ id: 'marquee', name: 'Marquee', use: 'High-energy stories.', file: 'components/templates/chapter/ChapterMarquee.tsx', Component: ChapterMarquee }];