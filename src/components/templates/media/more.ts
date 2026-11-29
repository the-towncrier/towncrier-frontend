import { TemplateEntry } from '../../../types/aiStory';
import { MediaAudioCard } from './MediaAudioCard';
import { MediaLiveCaptions } from './MediaLiveCaptions';
import { MediaBedtime } from './MediaBedtime';
import { MediaAudiogram } from './MediaAudiogram';
import { MediaListenAlong } from './MediaListenAlong';
import { MediaTalkingDrum } from './MediaTalkingDrum';
import { MediaChapterList } from './MediaChapterList';
import { MediaSoundMap } from './MediaSoundMap';
import { MediaUpNext } from './MediaUpNext';
import { MediaPillPlayer } from './MediaPillPlayer';
import { MediaDocumentary } from './MediaDocumentary';
import { MediaInterview } from './MediaInterview';
import { MediaPosterPlay } from './MediaPosterPlay';
import { MediaGramophone } from './MediaGramophone';
import { MediaInlineBar } from './MediaInlineBar';

import { withNarration } from '../kit/withNarration';

const f = (n: string) => `components/templates/media/${n}.tsx`;

export const mediaMore: TemplateEntry[] = [
{ id: 'audio-card', name: 'Audio card', use: 'Audio: quiet default.', file: f('MediaAudioCard'), Component: withNarration(MediaAudioCard) },
{ id: 'live-captions', name: 'Captioned slides', use: 'Video: words on each picture.', file: f('MediaLiveCaptions'), Component: MediaLiveCaptions },
{ id: 'bedtime', name: 'Bedtime', use: 'Audio: calm, with speed.', file: f('MediaBedtime'), Component: withNarration(MediaBedtime) },
{ id: 'audiogram', name: 'Audiogram', use: 'Audio: share card.', file: f('MediaAudiogram'), Component: withNarration(MediaAudiogram) },
{ id: 'listen-along', name: 'Listen along', use: 'Audio: tap a line to jump.', file: f('MediaListenAlong'), Component: withNarration(MediaListenAlong, { transcript: false }) },
{ id: 'talking-drum', name: 'Talking drum', use: 'Audio: signature player.', file: f('MediaTalkingDrum'), Component: withNarration(MediaTalkingDrum) },
{ id: 'chapter-list', name: 'Chapters', use: 'Audio: long narrations.', file: f('MediaChapterList'), Component: withNarration(MediaChapterList) },
{ id: 'sound-map', name: 'Listen on the map', use: 'Audio: place notes.', file: f('MediaSoundMap'), Component: MediaSoundMap },
{ id: 'up-next', name: 'Up next', use: 'Audio: keep listening.', file: f('MediaUpNext'), Component: withNarration(MediaUpNext) },
{ id: 'pill-player', name: 'Sticky pill', use: 'Audio: read and listen.', file: f('MediaPillPlayer'), Component: withNarration(MediaPillPlayer) },
{ id: 'documentary', name: 'Documentary slides', use: 'Video: chapters to jump.', file: f('MediaDocumentary'), Component: MediaDocumentary },
{ id: 'interview', name: 'Interview', use: 'Audio: conversational.', file: f('MediaInterview'), Component: withNarration(MediaInterview) },
{ id: 'poster-play', name: 'Big slideshow', use: 'Video: full-bleed slides.', file: f('MediaPosterPlay'), Component: MediaPosterPlay },
{ id: 'gramophone', name: 'Gramophone', use: 'Audio: early-1900s stories.', file: f('MediaGramophone'), Component: withNarration(MediaGramophone) },
{ id: 'inline-bar', name: 'Listen bar', use: 'Audio: top of any article.', file: f('MediaInlineBar'), Component: withNarration(MediaInlineBar) }];