import { TemplateEntry } from '../../../types/aiStory';
import { CompareDiagonalWipe } from './CompareDiagonalWipe';
import { CompareOpacity } from './CompareOpacity';
import { CompareScrollFade } from './CompareScrollFade';
import { CompareNewspapers } from './CompareNewspapers';
import { CompareTimeDial } from './CompareTimeDial';
import { CompareInterleave } from './CompareInterleave';
import { CompareFilmstrip } from './CompareFilmstrip';
import { CompareGangan } from './CompareGangan';
import { CompareSwipeAway } from './CompareSwipeAway';
import { ComparePostcards } from './ComparePostcards';
import { CompareObservations } from './CompareObservations';
import { CompareStamped } from './CompareStamped';
import { CompareBigGap } from './CompareBigGap';
import { CompareMirror } from './CompareMirror';
import { CompareColorize } from './CompareColorize';

const f = (n: string) => `components/templates/compare/${n}.tsx`;

export const compareMore: TemplateEntry[] = [
{ id: 'diagonal-wipe', name: 'Diagonal wipe', use: 'Dynamic, graphic change.', file: f('CompareDiagonalWipe'), Component: CompareDiagonalWipe },
{ id: 'opacity', name: 'Ghost blend', use: 'Aligned photos of one spot.', file: f('CompareOpacity'), Component: CompareOpacity },
{ id: 'scroll-fade', name: 'Scroll fade', use: 'Cinematic transformation.', file: f('CompareScrollFade'), Component: CompareScrollFade },
{ id: 'newspapers', name: 'Front pages', use: 'News and events.', file: f('CompareNewspapers'), Component: CompareNewspapers },
{ id: 'time-dial', name: 'Time machine', use: 'Playful, younger readers.', file: f('CompareTimeDial'), Component: CompareTimeDial },
{ id: 'interleave', name: 'Woven strips', use: 'Striking, artistic.', file: f('CompareInterleave'), Component: CompareInterleave },
{ id: 'filmstrip', name: 'Film frames', use: 'Film and media history.', file: f('CompareFilmstrip'), Component: CompareFilmstrip },
{ id: 'gangan', name: 'Gangan explains', use: 'Kids and classrooms.', file: f('CompareGangan'), Component: CompareGangan },
{ id: 'swipe-away', name: 'Swipe away', use: 'Tactile, mobile.', file: f('CompareSwipeAway'), Component: CompareSwipeAway },
{ id: 'postcards', name: 'Postcards', use: 'Towns and landmarks.', file: f('ComparePostcards'), Component: ComparePostcards },
{ id: 'observations', name: 'Changed / stayed', use: 'Teaching change over time.', file: f('CompareObservations'), Component: CompareObservations },
{ id: 'stamped', name: 'Stamped', use: 'Bold, clear labelling.', file: f('CompareStamped'), Component: CompareStamped },
{ id: 'big-gap', name: 'Years apart', use: 'When the gap is the story.', file: f('CompareBigGap'), Component: CompareBigGap },
{ id: 'mirror', name: 'Mirrored years', use: 'Typographic, editorial.', file: f('CompareMirror'), Component: CompareMirror },
{ id: 'colorize', name: 'Grey / colour', use: 'Old photos vs modern.', file: f('CompareColorize'), Component: CompareColorize }];