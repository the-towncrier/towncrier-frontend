import { ApiError, apiRequest } from './api';

const MB = 1024 * 1024;
const MAX_IMAGE_WIDTH = 1600;

// The server enforces the same limits; these only let us explain a refusal.
export const MEDIA_KINDS = {
  image: { types: ['image/jpeg', 'image/png', 'image/webp'], maxBytes: 5 * MB, label: 'a JPG, PNG or WebP image' },
  video: { types: ['video/mp4'], maxBytes: 25 * MB, label: 'an MP4 video' },
};
export type MediaKind = keyof typeof MEDIA_KINDS;

/**
 * No wider than MAX_IMAGE_WIDTH, or the file itself when that would not be smaller. JPEGs stay JPEG and the
 * rest become WebP: some email apps cannot show WebP, and hero photos go into newsletters.
 */
async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_IMAGE_WIDTH / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
  const smaller = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.8));
  // Browsers that cannot write WebP hand back a PNG instead.
  return smaller && smaller.type === type && smaller.size < file.size ? smaller : file;
}

/** Uploads story media straight to storage and returns the site path to save. Errors are written for the admin. */
export async function uploadMedia(file: File, kind: MediaKind): Promise<string> {
  const { types, maxBytes, label } = MEDIA_KINDS[kind];
  if (!types.includes(file.type)) throw new ApiError(400, 'wrong_type', `Choose ${label}.`);
  const body = kind === 'image'
    ? await shrinkImage(file).catch(() => {
        throw new ApiError(400, 'unreadable', "That image couldn't be read. Try another file.");
      })
    : file;
  if (body.size > maxBytes) throw new ApiError(400, 'too_large', `That file is too large. The limit is ${maxBytes / MB} MB.`);

  const link = await apiRequest<{ upload_url: string; headers: Record<string, string>; path: string }>(
    '/api/stories/media-uploads/',
    { method: 'POST', body: JSON.stringify({ content_type: body.type, size: body.size }) },
  );
  const res = await fetch(link.upload_url, { method: 'PUT', headers: link.headers, body }).catch(() => null);
  if (!res?.ok) throw new ApiError(res?.status ?? 0, 'upload_failed', "The upload didn't finish. Please try again.");
  return link.path;
}
