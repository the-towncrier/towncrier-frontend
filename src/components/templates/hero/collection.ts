import { TemplateEntry } from '../../../types/aiStory';
import { HeroFullBleedBand } from './HeroFullBleedBand';
import { HeroOverlapCard } from './HeroOverlapCard';
import { HeroImageInType } from './HeroImageInType';
import { HeroVerticalTitle } from './HeroVerticalTitle';
import { HeroCenterFrame } from './HeroCenterFrame';
import { HeroBlueWash } from './HeroBlueWash';
import { HeroBento } from './HeroBento';
import { HeroTimelineStrip } from './HeroTimelineStrip';
import { HeroStatLead } from './HeroStatLead';
import { HeroPeopleRow } from './HeroPeopleRow';
import { HeroIndex } from './HeroIndex';
import { HeroMinimal } from './HeroMinimal';
import { HeroDeepSerif } from './HeroDeepSerif';
import { HeroSerifCenter } from './HeroSerifCenter';
import { HeroMetaBar } from './HeroMetaBar';
import { HeroLeftRail } from './HeroLeftRail';
import { HeroWindow } from './HeroWindow';
import { HeroPill } from './HeroPill';
import { HeroPhotoStack } from './HeroPhotoStack';
import { HeroGalleryStrip } from './HeroGalleryStrip';
import { HeroMosaic } from './HeroMosaic';
import { HeroWordReveal } from './HeroWordReveal';
import { HeroPlaceMap } from './HeroPlaceMap';
import { HeroDataSheet } from './HeroDataSheet';
import { HeroHighlight } from './HeroHighlight';
import { HeroOutlineWord } from './HeroOutlineWord';
import { HeroChapterCount } from './HeroChapterCount';
import { HeroQuoteOver } from './HeroQuoteOver';
import { HeroReadTime } from './HeroReadTime';
import { HeroImageFirst } from './HeroImageFirst';
import { HeroTwoTone } from './HeroTwoTone';
import { HeroDiagonal } from './HeroDiagonal';
import { HeroHalfCircle } from './HeroHalfCircle';
import { HeroColumns } from './HeroColumns';
import { HeroTermTicker } from './HeroTermTicker';
import { HeroTakeaways } from './HeroTakeaways';
import { HeroSearch } from './HeroSearch';
import { HeroChat } from './HeroChat';
import { HeroOffsetBlock } from './HeroOffsetBlock';
import { HeroThickFrame } from './HeroThickFrame';
import { HeroTagLead } from './HeroTagLead';
import { HeroSlimImage } from './HeroSlimImage';
import { HeroPhotoScroller } from './HeroPhotoScroller';
import { HeroParallax } from './HeroParallax';
import { HeroSettle } from './HeroSettle';
import { HeroCurtain } from './HeroCurtain';
import { HeroDetailCrop } from './HeroDetailCrop';
import { HeroYearRange } from './HeroYearRange';
import { HeroGridLines } from './HeroGridLines';
import { HeroAsymmetric } from './HeroAsymmetric';
import { HeroCardFan } from './HeroCardFan';
import { HeroLetterbox } from './HeroLetterbox';
import { HeroTermLead } from './HeroTermLead';
import { HeroYearDot } from './HeroYearDot';
import { HeroBreadcrumb } from './HeroBreadcrumb';
import { HeroSummaryFirst } from './HeroSummaryFirst';
import { HeroCoverLines } from './HeroCoverLines';
import { HeroPortrait } from './HeroPortrait';
import { HeroThenNow } from './HeroThenNow';
import { HeroListen } from './HeroListen';
import { HeroBigQuestion } from './HeroBigQuestion';
import { HeroStatStrip } from './HeroStatStrip';
import { HeroHalfAndHalf } from './HeroHalfAndHalf';
import { HeroMuseumCaption } from './HeroMuseumCaption';
import { HeroCornerTitle } from './HeroCornerTitle';

const f = (n: string) => `components/templates/hero/${n}.tsx`;

/** Heroes 36–100. */
export const heroCollection: TemplateEntry[] = [
{ id: 'full-bleed-band', name: 'Full bleed + band', use: 'Any story with one strong image.', file: f('HeroFullBleedBand'), Component: HeroFullBleedBand },
{ id: 'overlap-card', name: 'Overlap card', use: 'Polished features.', file: f('HeroOverlapCard'), Component: HeroOverlapCard },
{ id: 'image-in-type', name: 'Image in type', use: 'Short, iconic names.', file: f('HeroImageInType'), Component: HeroImageInType },
{ id: 'vertical-title', name: 'Vertical title', use: 'Bold, poster-like openings.', file: f('HeroVerticalTitle'), Component: HeroVerticalTitle },
{ id: 'center-frame', name: 'Centre frame', use: 'Balanced, calm stories.', file: f('HeroCenterFrame'), Component: HeroCenterFrame },
{ id: 'blue-wash', name: 'Blue wash', use: 'Mixed-quality archive photos.', file: f('HeroBlueWash'), Component: HeroBlueWash },
{ id: 'bento', name: 'Bento', use: 'Stories with a key number.', file: f('HeroBento'), Component: HeroBento },
{ id: 'timeline-strip', name: 'Timeline strip', use: 'Chronological stories.', file: f('HeroTimelineStrip'), Component: HeroTimelineStrip },
{ id: 'stat-lead', name: 'Number first', use: 'When a figure is the hook.', file: f('HeroStatLead'), Component: HeroStatLead },
{ id: 'people-row', name: 'Cast row', use: 'People-led stories.', file: f('HeroPeopleRow'), Component: HeroPeopleRow },
{ id: 'index', name: 'Contents', use: 'Long, multi-chapter reads.', file: f('HeroIndex'), Component: HeroIndex },
{ id: 'minimal', name: 'Minimal', use: 'No strong image.', file: f('HeroMinimal'), Component: HeroMinimal },
{ id: 'deep-serif', name: 'Deep serif', use: 'Literary, reflective tone.', file: f('HeroDeepSerif'), Component: HeroDeepSerif },
{ id: 'serif-center', name: 'Serif centre', use: 'Classic, elegant openings.', file: f('HeroSerifCenter'), Component: HeroSerifCenter },
{ id: 'meta-bar', name: 'Meta bar', use: 'Fact-forward features.', file: f('HeroMetaBar'), Component: HeroMetaBar },
{ id: 'left-rail', name: 'Left rail', use: 'Structured, newsy stories.', file: f('HeroLeftRail'), Component: HeroLeftRail },
{ id: 'window', name: 'Window', use: 'Heritage and architecture.', file: f('HeroWindow'), Component: HeroWindow },
{ id: 'pill', name: 'Pill', use: 'Modern, playful topics.', file: f('HeroPill'), Component: HeroPill },
{ id: 'photo-stack', name: 'Photo stack', use: 'Personal and family stories.', file: f('HeroPhotoStack'), Component: HeroPhotoStack },
{ id: 'gallery-strip', name: 'Gallery strip', use: 'Image-rich stories.', file: f('HeroGalleryStrip'), Component: HeroGalleryStrip },
{ id: 'mosaic', name: 'Mosaic', use: 'Several good images.', file: f('HeroMosaic'), Component: HeroMosaic },
{ id: 'word-reveal', name: 'Word reveal', use: 'Dramatic titles.', file: f('HeroWordReveal'), Component: HeroWordReveal },
{ id: 'place-map', name: 'Place map', use: 'Place-based stories.', file: f('HeroPlaceMap'), Component: HeroPlaceMap },
{ id: 'data-sheet', name: 'Story file', use: 'Reference and classrooms.', file: f('HeroDataSheet'), Component: HeroDataSheet },
{ id: 'highlight', name: 'Highlight', use: 'Loud, confident titles.', file: f('HeroHighlight'), Component: HeroHighlight },
{ id: 'outline-word', name: 'Outline word', use: 'Names with presence.', file: f('HeroOutlineWord'), Component: HeroOutlineWord },
{ id: 'chapter-count', name: 'Chapter count', use: 'Show the scope up front.', file: f('HeroChapterCount'), Component: HeroChapterCount },
{ id: 'quote-over', name: 'Quote over image', use: 'Stories with a famous line.', file: f('HeroQuoteOver'), Component: HeroQuoteOver },
{ id: 'read-time', name: 'Read time', use: 'Quick reads.', file: f('HeroReadTime'), Component: HeroReadTime },
{ id: 'image-first', name: 'Image first', use: 'Exceptional photography.', file: f('HeroImageFirst'), Component: HeroImageFirst },
{ id: 'two-tone', name: 'Two tone', use: 'Bold brand openings.', file: f('HeroTwoTone'), Component: HeroTwoTone },
{ id: 'diagonal', name: 'Diagonal', use: 'Energetic, action stories.', file: f('HeroDiagonal'), Component: HeroDiagonal },
{ id: 'half-circle', name: 'Sunrise', use: 'Beginnings and origins.', file: f('HeroHalfCircle'), Component: HeroHalfCircle },
{ id: 'columns', name: 'Columns', use: 'Three related images.', file: f('HeroColumns'), Component: HeroColumns },
{ id: 'term-ticker', name: 'Word ticker', use: 'Stories with new vocabulary.', file: f('HeroTermTicker'), Component: HeroTermTicker },
{ id: 'takeaways', name: 'Gist first', use: 'Busy readers.', file: f('HeroTakeaways'), Component: HeroTakeaways },
{ id: 'search', name: 'Search result', use: 'Show the AI Studio question.', file: f('HeroSearch'), Component: HeroSearch },
{ id: 'chat', name: 'Gangan replies', use: 'Younger, conversational readers.', file: f('HeroChat'), Component: HeroChat },
{ id: 'offset-block', name: 'Offset block', use: 'Clean, modern features.', file: f('HeroOffsetBlock'), Component: HeroOffsetBlock },
{ id: 'thick-frame', name: 'Blue frame', use: 'Signature brand moment.', file: f('HeroThickFrame'), Component: HeroThickFrame },
{ id: 'tag-lead', name: 'Topic tag', use: 'Series and topics.', file: f('HeroTagLead'), Component: HeroTagLead },
{ id: 'slim-image', name: 'Slim image', use: 'Tall portrait images.', file: f('HeroSlimImage'), Component: HeroSlimImage },
{ id: 'photo-scroller', name: 'Photo scroller', use: 'Many captioned photos.', file: f('HeroPhotoScroller'), Component: HeroPhotoScroller },
{ id: 'parallax', name: 'Parallax', use: 'Cinematic, scroll-led.', file: f('HeroParallax'), Component: HeroParallax },
{ id: 'settle', name: 'Settle in', use: 'Atmospheric openings.', file: f('HeroSettle'), Component: HeroSettle },
{ id: 'curtain', name: 'Curtain', use: 'A reveal moment.', file: f('HeroCurtain'), Component: HeroCurtain },
{ id: 'detail-crop', name: 'Look closer', use: 'Artworks and artefacts.', file: f('HeroDetailCrop'), Component: HeroDetailCrop },
{ id: 'year-range', name: 'Year span', use: 'Long time spans.', file: f('HeroYearRange'), Component: HeroYearRange },
{ id: 'grid-lines', name: 'Visible grid', use: 'Design-led stories.', file: f('HeroGridLines'), Component: HeroGridLines },
{ id: 'asymmetric', name: 'Asymmetric', use: 'Short, punchy titles.', file: f('HeroAsymmetric'), Component: HeroAsymmetric },
{ id: 'card-fan', name: 'Chapter fan', use: 'Preview what’s inside.', file: f('HeroCardFan'), Component: HeroCardFan },
{ id: 'letterbox', name: 'Letterbox', use: 'Film-like stories.', file: f('HeroLetterbox'), Component: HeroLetterbox },
{ id: 'term-lead', name: 'Definition first', use: 'Unfamiliar key words.', file: f('HeroTermLead'), Component: HeroTermLead },
{ id: 'year-dot', name: 'Key year', use: 'One pivotal year.', file: f('HeroYearDot'), Component: HeroYearDot },
{ id: 'breadcrumb', name: 'Topic trail', use: 'Part of a bigger topic.', file: f('HeroBreadcrumb'), Component: HeroBreadcrumb },
{ id: 'summary-first', name: 'Summary first', use: 'Explainers.', file: f('HeroSummaryFirst'), Component: HeroSummaryFirst },
{ id: 'cover-lines', name: 'Cover lines', use: 'Magazine-style features.', file: f('HeroCoverLines'), Component: HeroCoverLines },
{ id: 'portrait', name: 'Portrait', use: 'Biographies.', file: f('HeroPortrait'), Component: HeroPortrait },
{ id: 'then-now', name: 'Then / now', use: 'Places that changed.', file: f('HeroThenNow'), Component: HeroThenNow },
{ id: 'listen', name: 'Listen', use: 'Audio-friendly openings.', file: f('HeroListen'), Component: HeroListen },
{ id: 'big-question', name: 'Big question', use: 'Curiosity-led stories.', file: f('HeroBigQuestion'), Component: HeroBigQuestion },
{ id: 'stat-strip', name: 'Stat strip', use: 'Data-rich stories.', file: f('HeroStatStrip'), Component: HeroStatStrip },
{ id: 'half-and-half', name: 'Half and half', use: 'Clean brand split.', file: f('HeroHalfAndHalf'), Component: HeroHalfAndHalf },
{ id: 'museum-caption', name: 'Museum label', use: 'Objects and artworks.', file: f('HeroMuseumCaption'), Component: HeroMuseumCaption },
{ id: 'corner-title', name: 'Corner title', use: 'Strong full images.', file: f('HeroCornerTitle'), Component: HeroCornerTitle }];