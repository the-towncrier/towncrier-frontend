import { TemplateEntry } from '../../../types/aiStory';
import { GalleryBento } from './GalleryBento';
import { GalleryCoverflow } from './GalleryCoverflow';
import { GalleryScrapbook } from './GalleryScrapbook';
import { GalleryFullScreenScroll } from './GalleryFullScreenScroll';
import { GalleryFilters } from './GalleryFilters';
import { GalleryExhibition } from './GalleryExhibition';
import { GalleryHorizontalScroll } from './GalleryHorizontalScroll';
import { GalleryNumberedSteps } from './GalleryNumberedSteps';
import { GalleryPhoneStories } from './GalleryPhoneStories';
import { GalleryHex } from './GalleryHex';
import { GalleryCaptionList } from './GalleryCaptionList';
import { GalleryFeatureStrip } from './GalleryFeatureStrip';
import { GalleryBeforeText } from './GalleryBeforeText';
import { GalleryMuseumCase } from './GalleryMuseumCase';
import { GalleryGuessCaption } from './GalleryGuessCaption';

const f = (n: string) => `components/templates/gallery/${n}.tsx`;

export const galleryMore: TemplateEntry[] = [
{ id: 'bento', name: 'Bento', use: 'One hero image plus support.', file: f('GalleryBento'), Component: GalleryBento },
{ id: 'coverflow', name: 'Coverflow', use: 'Browsing many images.', file: f('GalleryCoverflow'), Component: GalleryCoverflow },
{ id: 'scrapbook', name: 'Scrapbook', use: 'Family and community.', file: f('GalleryScrapbook'), Component: GalleryScrapbook },
{ id: 'full-screen-scroll', name: 'Full-width scroll', use: 'Photo essays.', file: f('GalleryFullScreenScroll'), Component: GalleryFullScreenScroll },
{ id: 'filters', name: 'Three looks', use: 'Mixed image quality.', file: f('GalleryFilters'), Component: GalleryFilters },
{ id: 'exhibition', name: 'Exhibition wall', use: 'Art and artefacts.', file: f('GalleryExhibition'), Component: GalleryExhibition },
{ id: 'horizontal-scroll', name: 'Scroll sideways', use: 'Cinematic flow.', file: f('GalleryHorizontalScroll'), Component: GalleryHorizontalScroll },
{ id: 'numbered-steps', name: 'Numbered', use: 'Images that tell a sequence.', file: f('GalleryNumberedSteps'), Component: GalleryNumberedSteps },
{ id: 'phone-stories', name: 'Phone stories', use: 'Young, social-native readers.', file: f('GalleryPhoneStories'), Component: GalleryPhoneStories },
{ id: 'hex', name: 'Honeycomb', use: 'Patterned, playful.', file: f('GalleryHex'), Component: GalleryHex },
{ id: 'caption-list', name: 'Catalogue', use: 'Archives with long captions.', file: f('GalleryCaptionList'), Component: GalleryCaptionList },
{ id: 'feature-strip', name: 'Expanding strips', use: 'Desktop showpiece.', file: f('GalleryFeatureStrip'), Component: GalleryFeatureStrip },
{ id: 'before-text', name: 'Intro + grid', use: 'Short sets of four.', file: f('GalleryBeforeText'), Component: GalleryBeforeText },
{ id: 'museum-case', name: 'Display case', use: 'Objects and artefacts.', file: f('GalleryMuseumCase'), Component: GalleryMuseumCase },
{ id: 'guess-caption', name: 'Guess the scene', use: 'Interactive, curious readers.', file: f('GalleryGuessCaption'), Component: GalleryGuessCaption }];