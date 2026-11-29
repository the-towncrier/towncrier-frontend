import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const FALLBACKS = [
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1200&auto=format&fit=crop&q=80',
];

function sanitize(text?: string): string {
  if (!text) return 'Archival record';
  return text.replace(/<[^>]*>/g, '').replace(/&[a-z0-9#]+;/gi, ' ').trim();
}

/** Asymmetric mosaic: one hero frame, the rest arranged around it. */
export function GalleryMosaic({ story }: TemplateProps) {
  const photos = story.photos?.length ? story.photos : [{ src: story.image, caption: 'Archival record' }];
  const safePhotos = [0, 1, 2, 3, 4].map((idx) => {
    const item = photos[idx] || photos[idx % photos.length];
    return {
      src: item?.src || FALLBACKS[idx % FALLBACKS.length],
      caption: sanitize(item?.caption) || `Archival record #${idx + 1}`,
    };
  });

  const [a, b, c, d, e] = safePhotos;

  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex items-end justify-between">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">In pictures</h2>
        <p className="font-mono text-xs text-criersoft">{photos.length} frames</p>
      </div>
      <div className="mt-10 grid gap-3 md:h-[560px] md:grid-cols-6 md:grid-rows-2">
        {[
          { p: a, cls: 'md:col-span-3 md:row-span-2', fallback: FALLBACKS[0] },
          { p: b, cls: 'md:col-span-2', fallback: FALLBACKS[1] },
          { p: c, cls: 'md:col-span-1', fallback: FALLBACKS[2] },
          { p: d, cls: 'md:col-span-1', fallback: FALLBACKS[3] },
          { p: e, cls: 'md:col-span-2', fallback: FALLBACKS[4] },
        ].map(({ p, cls, fallback }, i) => (
          <figure key={i} className={`group relative h-[240px] overflow-hidden rounded-[20px] bg-black/20 md:h-auto ${cls}`}>
            <img
              src={p.src}
              alt={p.caption}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                if (target.src !== fallback) target.src = fallback;
              }}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
            <figcaption className="absolute bottom-0 left-0 max-w-full truncate bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-bone">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}