import { TemplateEntry } from '../../../types/aiStory';
import { ImageFullBleed } from './ImageFullBleed';
import { ImageMuseum } from './ImageMuseum';
import { ImageZoom } from './ImageZoom';
import { ImageHotspots } from './ImageHotspots';
import { ImageCaptionSide } from './ImageCaptionSide';
import { ImageCurtain } from './ImageCurtain';
import { ImageBlueprint } from './ImageBlueprint';
import { ImageTextWindow } from './ImageTextWindow';
import { ImagePanorama } from './ImagePanorama';
import { ImagePair } from './ImagePair';

const f = (n: string) => `components/templates/image/${n}.tsx`;

export const imageTemplates: TemplateEntry[] = [
{ id: 'full-bleed', name: 'Full bleed', use: 'A breath between sections.', file: f('ImageFullBleed'), Component: ImageFullBleed },
{ id: 'museum', name: 'Museum frame', use: 'Artefacts and artworks.', file: f('ImageMuseum'), Component: ImageMuseum },
{ id: 'zoom', name: 'Zoom', use: 'Detail-rich images.', file: f('ImageZoom'), Component: ImageZoom },
{ id: 'hotspots', name: 'Hotspots', use: 'Explaining what’s in a picture.', file: f('ImageHotspots'), Component: ImageHotspots },
{ id: 'caption-side', name: 'Long caption', use: 'Images that need context.', file: f('ImageCaptionSide'), Component: ImageCaptionSide },
{ id: 'curtain', name: 'Curtain reveal', use: 'A dramatic first look.', file: f('ImageCurtain'), Component: ImageCurtain },
{ id: 'blueprint', name: 'Blueprint', use: 'Places, buildings and objects.', file: f('ImageBlueprint'), Component: ImageBlueprint },
{ id: 'text-window', name: 'Text window', use: 'Short, iconic names.', file: f('ImageTextWindow'), Component: ImageTextWindow },
{ id: 'panorama', name: 'Panorama', use: 'Landscapes and crowds.', file: f('ImagePanorama'), Component: ImagePanorama },
{ id: 'pair', name: 'Pair', use: 'Two images that talk to each other.', file: f('ImagePair'), Component: ImagePair }];