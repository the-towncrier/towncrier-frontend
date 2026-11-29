import { TemplateEntry } from '../../../types/aiStory';
import { HeroSplitScreen } from './HeroSplitScreen';
import { HeroStackedType } from './HeroStackedType';
import { HeroPolaroid } from './HeroPolaroid';
import { HeroCaseFile } from './HeroCaseFile';
import { HeroArch } from './HeroArch';
import { HeroYearsAgo } from './HeroYearsAgo';
import { HeroDuotone } from './HeroDuotone';
import { HeroBookCover } from './HeroBookCover';
import { HeroTriptych } from './HeroTriptych';
import { HeroScrollZoom } from './HeroScrollZoom';
import { HeroSwissGrid } from './HeroSwissGrid';
import { HeroBanner } from './HeroBanner';
import { HeroDateline } from './HeroDateline';
import { HeroRingText } from './HeroRingText';
import { HeroInterview } from './HeroInterview';

const f = (n: string) => `components/templates/hero/${n}.tsx`;

export const heroMore: TemplateEntry[] = [
{ id: 'split-screen', name: 'Split screen', use: 'Any story with one strong image.', file: f('HeroSplitScreen'), Component: HeroSplitScreen },
{ id: 'stacked-type', name: 'Stacked type', use: 'Short, iconic names.', file: f('HeroStackedType'), Component: HeroStackedType },
{ id: 'polaroid', name: 'Polaroid', use: 'Personal and family stories.', file: f('HeroPolaroid'), Component: HeroPolaroid },
{ id: 'case-file', name: 'Case file', use: 'Mysteries and investigations.', file: f('HeroCaseFile'), Component: HeroCaseFile },
{ id: 'arch', name: 'Arch', use: 'Heritage, faith and architecture.', file: f('HeroArch'), Component: HeroArch },
{ id: 'years-ago', name: 'Years ago', use: 'When distance in time is the hook.', file: f('HeroYearsAgo'), Component: HeroYearsAgo },
{ id: 'duotone', name: 'Blue duotone', use: 'Archive photos of mixed quality.', file: f('HeroDuotone'), Component: HeroDuotone },
{ id: 'book-cover', name: 'Book cover', use: 'Long, multi-chapter stories.', file: f('HeroBookCover'), Component: HeroBookCover },
{ id: 'triptych', name: 'Triptych', use: 'Three strong images.', file: f('HeroTriptych'), Component: HeroTriptych },
{ id: 'scroll-zoom', name: 'Scroll zoom', use: 'Cinematic openings.', file: f('HeroScrollZoom'), Component: HeroScrollZoom },
{ id: 'swiss-grid', name: 'Swiss grid', use: 'Serious, design-led stories.', file: f('HeroSwissGrid'), Component: HeroSwissGrid },
{ id: 'banner', name: 'Banner', use: 'Loud events and celebrations.', file: f('HeroBanner'), Component: HeroBanner },
{ id: 'dateline', name: 'Dateline', use: 'Literary, long reads.', file: f('HeroDateline'), Component: HeroDateline },
{ id: 'ring-text', name: 'Seal', use: 'Kingdoms, institutions, legends.', file: f('HeroRingText'), Component: HeroRingText },
{ id: 'interview', name: 'You asked', use: 'Show the reader’s question.', file: f('HeroInterview'), Component: HeroInterview }];