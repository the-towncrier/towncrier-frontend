import { TemplateEntry } from '../../../types/aiStory';
import { ChapterOutline } from './ChapterOutline';
import { ChapterTab } from './ChapterTab';
import { ChapterRemaining } from './ChapterRemaining';
import { ChapterKeyword } from './ChapterKeyword';
import { ChapterScene } from './ChapterScene';
import { ChapterFolio } from './ChapterFolio';
import { ChapterRoadSign } from './ChapterRoadSign';
import { ChapterTape } from './ChapterTape';
import { ChapterBreadcrumb } from './ChapterBreadcrumb';
import { ChapterQuoteLead } from './ChapterQuoteLead';
import { ChapterPhotoStrip } from './ChapterPhotoStrip';
import { ChapterPlace } from './ChapterPlace';
import { ChapterCircle } from './ChapterCircle';
import { ChapterSpotlight } from './ChapterSpotlight';
import { ChapterSticky } from './ChapterSticky';

const f = (n: string) => `components/templates/chapter/${n}.tsx`;

export const chapterMore: TemplateEntry[] = [
{ id: 'outline', name: 'Outline numeral', use: 'Bold, graphic stories.', file: f('ChapterOutline'), Component: ChapterOutline },
{ id: 'tab', name: 'Folder tabs', use: 'Archive and document stories.', file: f('ChapterTab'), Component: ChapterTab },
{ id: 'remaining', name: 'Chapters left', use: 'Long stories; keeps readers going.', file: f('ChapterRemaining'), Component: ChapterRemaining },
{ id: 'keyword', name: 'Keyword', use: 'Chapters with one big idea.', file: f('ChapterKeyword'), Component: ChapterKeyword },
{ id: 'scene', name: 'Scene heading', use: 'Dramatic retellings.', file: f('ChapterScene'), Component: ChapterScene },
{ id: 'folio', name: 'Book page', use: 'Literary and legend stories.', file: f('ChapterFolio'), Component: ChapterFolio },
{ id: 'road-sign', name: 'Road sign', use: 'Journeys.', file: f('ChapterRoadSign'), Component: ChapterRoadSign },
{ id: 'tape', name: 'Tape', use: 'Turning points and conflict.', file: f('ChapterTape'), Component: ChapterTape },
{ id: 'breadcrumb', name: 'Breadcrumb', use: 'Show where you are in the story.', file: f('ChapterBreadcrumb'), Component: ChapterBreadcrumb },
{ id: 'quote-lead', name: 'Epigraph', use: 'Chapters tied to a person.', file: f('ChapterQuoteLead'), Component: ChapterQuoteLead },
{ id: 'photo-strip', name: 'Photo strip', use: 'Image-rich chapters.', file: f('ChapterPhotoStrip'), Component: ChapterPhotoStrip },
{ id: 'place', name: 'Place pin', use: 'When each chapter moves location.', file: f('ChapterPlace'), Component: ChapterPlace },
{ id: 'circle', name: 'Number disc', use: 'Friendly, younger readers.', file: f('ChapterCircle'), Component: ChapterCircle },
{ id: 'spotlight', name: 'Spotlight', use: 'Performance and drama.', file: f('ChapterSpotlight'), Component: ChapterSpotlight },
{ id: 'sticky', name: 'Sticky note', use: 'Playful, scrapbook tone.', file: f('ChapterSticky'), Component: ChapterSticky }];