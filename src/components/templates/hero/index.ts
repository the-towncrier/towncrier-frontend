import { TemplateEntry } from '../../../types/aiStory';
import { HeroPoster } from './HeroPoster';
import { HeroSplit } from './HeroSplit';
import { HeroGiantYear } from './HeroGiantYear';
import { HeroEditorial } from './HeroEditorial';
import { HeroPrompt } from './HeroPrompt';
import { HeroCoordinates } from './HeroCoordinates';
import { HeroStack } from './HeroStack';
import { HeroFilmstrip } from './HeroFilmstrip';
import { HeroRedacted } from './HeroRedacted';
import { HeroMagazine } from './HeroMagazine';
import { HeroCentered } from './HeroCentered';
import { HeroSlideshow } from './HeroSlideshow';
import { HeroTypewriter } from './HeroTypewriter';
import { HeroTabloid } from './HeroTabloid';
import { HeroCollage } from './HeroCollage';
import { HeroCircle } from './HeroCircle';
import { HeroQuoteLed } from './HeroQuoteLed';
import { HeroGangan } from './HeroGangan';
import { HeroTicket } from './HeroTicket';
import { HeroMarquee } from './HeroMarquee';

const f = (n: string) => `components/templates/hero/${n}.tsx`;

export const heroTemplates: TemplateEntry[] = [
{ id: 'poster', name: 'Poster', use: 'Strong photo, big moment.', file: f('HeroPoster'), Component: HeroPoster },
{ id: 'split', name: 'Split', use: 'Brand-forward; works with any image.', file: f('HeroSplit'), Component: HeroSplit },
{ id: 'giant-year', name: 'Giant year', use: 'When the date is the hook.', file: f('HeroGiantYear'), Component: HeroGiantYear },
{ id: 'editorial', name: 'Editorial', use: 'People and portraits; a quieter tone.', file: f('HeroEditorial'), Component: HeroEditorial },
{ id: 'prompt', name: 'Prompt', use: 'Default for AI Studio stories.', file: f('HeroPrompt'), Component: HeroPrompt },
{ id: 'coordinates', name: 'Coordinates', use: 'Places and maps.', file: f('HeroCoordinates'), Component: HeroCoordinates },
{ id: 'stack', name: 'Stack', use: 'Long titles that need breaking up.', file: f('HeroStack'), Component: HeroStack },
{ id: 'filmstrip', name: 'Filmstrip', use: 'Stories with several good images.', file: f('HeroFilmstrip'), Component: HeroFilmstrip },
{ id: 'redacted', name: 'Redacted', use: 'Weird or “sounds fake” stories.', file: f('HeroRedacted'), Component: HeroRedacted },
{ id: 'magazine', name: 'Magazine cover', use: 'Flagship stories.', file: f('HeroMagazine'), Component: HeroMagazine },
{ id: 'centered', name: 'Type only', use: 'No good image? Use this.', file: f('HeroCentered'), Component: HeroCentered },
{ id: 'slideshow', name: 'Slideshow', use: 'Several strong images.', file: f('HeroSlideshow'), Component: HeroSlideshow },
{ id: 'typewriter', name: 'Typewriter', use: 'Show the reader’s prompt becoming a story.', file: f('HeroTypewriter'), Component: HeroTypewriter },
{ id: 'tabloid', name: 'Front page', use: 'News events and scandals.', file: f('HeroTabloid'), Component: HeroTabloid },
{ id: 'collage', name: 'Collage', use: 'Culture, music and festivals.', file: f('HeroCollage'), Component: HeroCollage },
{ id: 'circle', name: 'Ripple circle', use: 'Portraits and objects.', file: f('HeroCircle'), Component: HeroCircle },
{ id: 'quote-led', name: 'Quote-led', use: 'Stories with a famous line.', file: f('HeroQuoteLed'), Component: HeroQuoteLed },
{ id: 'gangan', name: 'Gangan announces', use: 'Kids and playful stories.', file: f('HeroGangan'), Component: HeroGangan },
{ id: 'ticket', name: 'Ticket', use: 'Events, shows and journeys.', file: f('HeroTicket'), Component: HeroTicket },
{ id: 'marquee', name: 'Marquee', use: 'Short, iconic names.', file: f('HeroMarquee'), Component: HeroMarquee }];