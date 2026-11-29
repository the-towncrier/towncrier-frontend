import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { SceneClip } from '../../story/scenes/SceneClip';
import { ClipFrame } from '../../../types/story';
import { generateAiStoryImage, isRateLimitedOrInvalidImage } from '../../../services/imageSearchService';

/** Photo slideshow & video sequence: using the authentic SceneClip motion slider from the main stories */
export function MediaVideoPoster({ story }: TemplateProps) {
  const videoUrl = story.videoUrl || story.media?.videoUrl;
  const topicTitle = story.title || story.prompt || 'Living Archive';
  const storyEra = story.year || story.period || 'Archive';

  const rawPhotos = story.photos?.length
    ? story.photos
    : story.gallery?.length
    ? story.gallery.map((g, i) => ({
        src: g,
        caption: generateAiStoryImage(topicTitle, 'gallery', i, storyEra).caption,
      }))
    : [{ src: story.image, caption: story.hook || story.title }];

  const narrativeBeats = [
    ...(story.media?.transcript || []),
    ...(story.chapters || []).map((c) => `${c.title}: ${c.body}`),
    ...(story.timeline || []).map((t) => `${t.year} — ${t.title}: ${t.body}`),
    ...(story.facts || []).map((f) => `${f.hook} ${f.reveal}`),
    ...(story.body || []),
  ]
    .map((line) => (line || '').replace(/<[^>]*>/g, '').trim())
    .filter((line) => line.length > 12);

  const uniqueBeats = Array.from(new Set(narrativeBeats));

  const frames: ClipFrame[] = rawPhotos.map((p, idx) => {
    const rawCap = (p.caption || '').replace(/<[^>]*>/g, '').trim();
    const isGenericCaption =
      !rawCap ||
      rawCap.toLowerCase() === (story.title || '').toLowerCase() ||
      /^(Archival documentary photograph|Documented archival record|Archival record|Primary archival record|Documentary perspective|Historical visual record)/i.test(
        rawCap
      );
    const beatCaption = uniqueBeats[idx % Math.max(1, uniqueBeats.length)];
    const finalCaption =
      !isGenericCaption && idx > 0
        ? rawCap
        : beatCaption || rawCap || generateAiStoryImage(topicTitle, 'gallery', idx, storyEra).caption;

    const validSrc =
      p.src && !isRateLimitedOrInvalidImage(p.src)
        ? p.src
        : generateAiStoryImage(topicTitle, 'gallery', idx, storyEra).url;

    return {
      src: validSrc,
      alt: finalCaption || `${story.title} archival frame ${idx + 1}`,
      caption: finalCaption,
    };
  });

  return (
    <section aria-roledescription="slideshow" aria-label={story.media?.title || story.title} className="w-full bg-[#0a0d16] py-16 px-4 sm:px-8 md:px-14 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-criersoft">
              Archival Motion Sequence & Media
            </span>
            <h2 className="mt-1 font-tight text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {story.media?.title || story.title}
            </h2>
          </div>
          <span className="rounded-full bg-white/10 px-3.5 py-1 font-mono text-xs text-white/70">
            {frames.length} archival frames
          </span>
        </div>

        <SceneClip
          videoSrc={videoUrl}
          frames={frames}
          poster={story.image}
          label={`${story.title} · Motion sequence`}
          treatment="archival"
        />

        {story.media?.note && (
          <p className="mt-4 text-center font-mono text-xs text-white/50">
            {story.media.note}
          </p>
        )}
      </div>
    </section>
  );
}