import { TemplateEntry } from '../../../types/aiStory';
import { MediaWaveform } from './MediaWaveform';
import { MediaVideoPoster } from './MediaVideoPoster';
import { MediaPodcast } from './MediaPodcast';
import { MediaMixer } from './MediaMixer';
import { MediaTranscript } from './MediaTranscript';
import { MediaVinyl } from './MediaVinyl';
import { MediaRadio } from './MediaRadio';
import { MediaReels } from './MediaReels';
import { MediaNarrator } from './MediaNarrator';
import { MediaCassette } from './MediaCassette';
import { MediaMiniPlayer } from './MediaMiniPlayer';
import { MediaChapterMarkers } from './MediaChapterMarkers';
import { MediaVoiceNote } from './MediaVoiceNote';
import { MediaCinema } from './MediaCinema';
import { MediaKaraoke } from './MediaKaraoke';
import { MediaPlaylist } from './MediaPlaylist';
import { MediaPhoneCall } from './MediaPhoneCall';
import { MediaEqualizer } from './MediaEqualizer';
import { MediaBroadcast } from './MediaBroadcast';
import { MediaBoombox } from './MediaBoombox';

import { withNarration } from '../kit/withNarration';

const f = (n: string) => `components/templates/media/${n}.tsx`;

/**
 * Audio templates are wrapped in withNarration: the device voice reads the story's lines and the
 * same words are shown as text underneath. "Video" templates are image + text slideshows.
 */
export const mediaTemplates: TemplateEntry[] = [
{ id: 'video-poster', name: 'Photo slideshow', use: 'Video: SceneClip archival motion sequence.', file: f('MediaVideoPoster'), Component: MediaVideoPoster },
{ id: 'waveform', name: 'Waveform', use: 'Audio: narration.', file: f('MediaWaveform'), Component: withNarration(MediaWaveform) },
{ id: 'podcast', name: 'Podcast card', use: 'Audio: long reads.', file: f('MediaPodcast'), Component: withNarration(MediaPodcast) },
{ id: 'mixer', name: 'Listen your way', use: 'Audio: speed control.', file: f('MediaMixer'), Component: withNarration(MediaMixer) },
{ id: 'transcript', name: 'Live transcript', use: 'Audio: accessible narration.', file: f('MediaTranscript'), Component: withNarration(MediaTranscript, { transcript: false }) },
{ id: 'vinyl', name: 'Vinyl', use: 'Audio: music stories.', file: f('MediaVinyl'), Component: withNarration(MediaVinyl) },
{ id: 'radio', name: 'Radio dial', use: 'Audio: chapters as stations.', file: f('MediaRadio'), Component: MediaRadio },
{ id: 'reels', name: 'Story reels', use: 'Video: vertical slides.', file: f('MediaReels'), Component: MediaReels },
{ id: 'narrator', name: 'Gangan narrates', use: 'Audio: younger readers.', file: f('MediaNarrator'), Component: withNarration(MediaNarrator) },
{ id: 'cassette', name: 'Cassette', use: 'Audio: oral history.', file: f('MediaCassette'), Component: withNarration(MediaCassette) },
{ id: 'mini-player', name: 'Mini player', use: 'Audio: alongside reading.', file: f('MediaMiniPlayer'), Component: withNarration(MediaMiniPlayer) },
{ id: 'chapter-markers', name: 'Chapter markers', use: 'Audio: long narrations.', file: f('MediaChapterMarkers'), Component: withNarration(MediaChapterMarkers) },
{ id: 'voice-note', name: 'Voice note', use: 'Audio: casual tone.', file: f('MediaVoiceNote'), Component: withNarration(MediaVoiceNote) },
{ id: 'cinema', name: 'Cinema slides', use: 'Video: widescreen slides.', file: f('MediaCinema'), Component: MediaCinema },
{ id: 'karaoke', name: 'Karaoke', use: 'Audio: chants and poems.', file: f('MediaKaraoke'), Component: withNarration(MediaKaraoke) },
{ id: 'playlist', name: 'Album', use: 'Audio: chapter by chapter.', file: f('MediaPlaylist'), Component: MediaPlaylist },
{ id: 'phone-call', name: 'Phone call', use: 'Audio: playful.', file: f('MediaPhoneCall'), Component: withNarration(MediaPhoneCall) },
{ id: 'equalizer', name: 'Equaliser', use: 'Audio: music-forward.', file: f('MediaEqualizer'), Component: withNarration(MediaEqualizer) },
{ id: 'broadcast', name: 'News slides', use: 'Video: news events.', file: f('MediaBroadcast'), Component: MediaBroadcast },
{ id: 'boombox', name: 'Boombox', use: 'Audio: street culture.', file: f('MediaBoombox'), Component: withNarration(MediaBoombox) }];