import { TemplateEntry } from '../../../types/aiStory';
import { GalleryMasonry } from './GalleryMasonry';
import { GalleryFilmReel } from './GalleryFilmReel';
import { GalleryPolaroidWall } from './GalleryPolaroidWall';
import { GalleryGrid } from './GalleryGrid';
import { GalleryHoverCaption } from './GalleryHoverCaption';
import { GalleryThumbStrip } from './GalleryThumbStrip';
import { GalleryStacking } from './GalleryStacking';
import { GalleryCircles } from './GalleryCircles';
import { GalleryIndex } from './GalleryIndex';
import { GalleryRhythm } from './GalleryRhythm';
import { GalleryMosaic } from './GalleryMosaic';
import { GalleryCarousel } from './GalleryCarousel';
import { GalleryLightbox } from './GalleryLightbox';
import { GalleryDeck } from './GalleryDeck';
import { GalleryContactSheet } from './GalleryContactSheet';
import { GalleryAccordion } from './GalleryAccordion';
import { GallerySalon } from './GallerySalon';
import { GalleryScroller } from './GalleryScroller';
import { GallerySlideshow } from './GallerySlideshow';
import { GalleryDuotone } from './GalleryDuotone';

const f = (n: string) => `components/templates/gallery/${n}.tsx`;

export const galleryTemplates: TemplateEntry[] = [
{ id: 'mosaic', name: 'Mosaic', use: 'One hero image plus support.', file: f('GalleryMosaic'), Component: GalleryMosaic },
{ id: 'carousel', name: 'Carousel', use: 'One frame at a time, big.', file: f('GalleryCarousel'), Component: GalleryCarousel },
{ id: 'lightbox', name: 'Lightbox', use: 'Lots of photos worth a closer look.', file: f('GalleryLightbox'), Component: GalleryLightbox },
{ id: 'deck', name: 'Print deck', use: 'Playful, tactile browsing.', file: f('GalleryDeck'), Component: GalleryDeck },
{ id: 'contact-sheet', name: 'Contact sheet', use: 'Documentary and photojournalism.', file: f('GalleryContactSheet'), Component: GalleryContactSheet },
{ id: 'accordion', name: 'Accordion', use: 'A compact, interactive row.', file: f('GalleryAccordion'), Component: GalleryAccordion },
{ id: 'salon', name: 'Salon wall', use: 'Art, artefacts and museum stories.', file: f('GallerySalon'), Component: GallerySalon },
{ id: 'scroller', name: 'Scroller', use: 'Mobile-friendly reels.', file: f('GalleryScroller'), Component: GalleryScroller },
{ id: 'slideshow', name: 'Slideshow', use: 'Captions that matter.', file: f('GallerySlideshow'), Component: GallerySlideshow },
{ id: 'duotone', name: 'Blueprint duotone', use: 'Unify mixed images in brand blue.', file: f('GalleryDuotone'), Component: GalleryDuotone },
{ id: 'masonry', name: 'Masonry', use: 'Mixed portrait and landscape images.', file: f('GalleryMasonry'), Component: GalleryMasonry },
{ id: 'film-reel', name: 'Film reel', use: 'Film, media and nostalgia.', file: f('GalleryFilmReel'), Component: GalleryFilmReel },
{ id: 'polaroid-wall', name: 'Polaroid wall', use: 'Personal, warm stories.', file: f('GalleryPolaroidWall'), Component: GalleryPolaroidWall },
{ id: 'grid', name: 'Captioned grid', use: 'Default, calm and clear.', file: f('GalleryGrid'), Component: GalleryGrid },
{ id: 'hover-caption', name: 'Hover captions', use: 'Image-first, minimal text.', file: f('GalleryHoverCaption'), Component: GalleryHoverCaption },
{ id: 'thumb-strip', name: 'Thumbnails', use: 'Many photos, one focus.', file: f('GalleryThumbStrip'), Component: GalleryThumbStrip },
{ id: 'stacking', name: 'Stacking', use: 'Dramatic scroll sequence.', file: f('GalleryStacking'), Component: GalleryStacking },
{ id: 'circles', name: 'Circles', use: 'Portraits and faces.', file: f('GalleryCircles'), Component: GalleryCircles },
{ id: 'index', name: 'Caption index', use: 'When captions tell the story.', file: f('GalleryIndex'), Component: GalleryIndex },
{ id: 'rhythm', name: 'Editorial rhythm', use: 'Magazine-style picture essays.', file: f('GalleryRhythm'), Component: GalleryRhythm }];