import { TemplateEntry } from '../../../types/aiStory';
import { ImagePolaroidSingle } from './ImagePolaroidSingle';
import { ImageArchCrop } from './ImageArchCrop';
import { ImageDuotoneBlue } from './ImageDuotoneBlue';
import { ImageSpotlightReveal } from './ImageSpotlightReveal';
import { ImageCaptionCard } from './ImageCaptionCard';
import { ImageFramedMat } from './ImageFramedMat';
import { ImageKenBurns } from './ImageKenBurns';
import { ImageBigNumber } from './ImageBigNumber';
import { ImageTornEdge } from './ImageTornEdge';
import { ImagePeek } from './ImagePeek';
import { ImageDetailCrops } from './ImageDetailCrops';
import { ImageCircleFrame } from './ImageCircleFrame';
import { ImageMeta } from './ImageMeta';
import { ImageTilt } from './ImageTilt';
import { ImageQuoteOver } from './ImageQuoteOver';
import { ImageStampedArchive } from './ImageStampedArchive';
import { ImageVertical } from './ImageVertical';
import { ImageGrayToColor } from './ImageGrayToColor';
import { ImageMagnifier } from './ImageMagnifier';
import { ImageWindowBlinds } from './ImageWindowBlinds';
import { ImageNumberedNotes } from './ImageNumberedNotes';
import { ImageOffsetBlock } from './ImageOffsetBlock';
import { ImageCaptionTyped } from './ImageCaptionTyped';
import { ImageGanganPoints } from './ImageGanganPoints';
import { ImageHorizonWord } from './ImageHorizonWord';

const f = (n: string) => `components/templates/image/${n}.tsx`;

export const imageMore: TemplateEntry[] = [
{ id: 'polaroid', name: 'Polaroid', use: 'Personal, warm moments.', file: f('ImagePolaroidSingle'), Component: ImagePolaroidSingle },
{ id: 'arch', name: 'Arch crop', use: 'Architecture and heritage.', file: f('ImageArchCrop'), Component: ImageArchCrop },
{ id: 'duotone', name: 'Blue duotone', use: 'Low-quality archive images.', file: f('ImageDuotoneBlue'), Component: ImageDuotoneBlue },
{ id: 'spotlight', name: 'Torchlight', use: 'Dark, mysterious scenes.', file: f('ImageSpotlightReveal'), Component: ImageSpotlightReveal },
{ id: 'caption-card', name: 'Caption card', use: 'Images that need explaining.', file: f('ImageCaptionCard'), Component: ImageCaptionCard },
{ id: 'framed-mat', name: 'Framed', use: 'Artworks and portraits.', file: f('ImageFramedMat'), Component: ImageFramedMat },
{ id: 'ken-burns', name: 'Slow pan', use: 'Documentary mood.', file: f('ImageKenBurns'), Component: ImageKenBurns },
{ id: 'big-number', name: 'Stat overlay', use: 'An image that proves a number.', file: f('ImageBigNumber'), Component: ImageBigNumber },
{ id: 'torn-edge', name: 'Torn edge', use: 'Old books and manuscripts.', file: f('ImageTornEdge'), Component: ImageTornEdge },
{ id: 'peek', name: 'Peek', use: 'Reveal moments.', file: f('ImagePeek'), Component: ImagePeek },
{ id: 'detail-crops', name: 'Details', use: 'Images rich in detail.', file: f('ImageDetailCrops'), Component: ImageDetailCrops },
{ id: 'circle-frame', name: 'Circle', use: 'Faces and objects.', file: f('ImageCircleFrame'), Component: ImageCircleFrame },
{ id: 'meta', name: 'Museum data', use: 'Artefacts; show provenance.', file: f('ImageMeta'), Component: ImageMeta },
{ id: 'tilt', name: 'Tilt card', use: 'Playful, tactile.', file: f('ImageTilt'), Component: ImageTilt },
{ id: 'quote-over', name: 'Image + voice', use: 'An image tied to a person.', file: f('ImageQuoteOver'), Component: ImageQuoteOver },
{ id: 'stamped-archive', name: 'Archive print', use: 'Historical photographs.', file: f('ImageStampedArchive'), Component: ImageStampedArchive },
{ id: 'vertical', name: 'Portrait', use: 'Tall images and people.', file: f('ImageVertical'), Component: ImageVertical },
{ id: 'gray-to-color', name: 'Colour in', use: 'Past brought to life.', file: f('ImageGrayToColor'), Component: ImageGrayToColor },
{ id: 'magnifier', name: 'Magnifier', use: 'Maps, documents, fine detail.', file: f('ImageMagnifier'), Component: ImageMagnifier },
{ id: 'window-blinds', name: 'Slats', use: 'Graphic, moody.', file: f('ImageWindowBlinds'), Component: ImageWindowBlinds },
{ id: 'numbered-notes', name: 'Image + notes', use: 'Teaching from one image.', file: f('ImageNumberedNotes'), Component: ImageNumberedNotes },
{ id: 'offset-block', name: 'Offset block', use: 'Clean, graphic default.', file: f('ImageOffsetBlock'), Component: ImageOffsetBlock },
{ id: 'caption-typed', name: 'Photojournal', use: 'News and reportage.', file: f('ImageCaptionTyped'), Component: ImageCaptionTyped },
{ id: 'gangan-points', name: 'Gangan explains', use: 'Younger readers.', file: f('ImageGanganPoints'), Component: ImageGanganPoints },
{ id: 'horizon-word', name: 'Horizon word', use: 'Landscapes and cities.', file: f('ImageHorizonWord'), Component: ImageHorizonWord }];