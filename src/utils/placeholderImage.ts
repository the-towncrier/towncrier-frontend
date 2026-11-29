/** Brand placeholder for any image slot the story can't fill. Light blue field, simple picture glyph. */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="600" fill="#e6ebf7"/>
<g fill="none" stroke="#9db4f0" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">
<rect x="310" y="220" width="180" height="140" rx="16"/>
<circle cx="360" cy="268" r="16"/>
<path d="M318 344l58-58 44 44 26-26 36 36"/>
</g>
<text x="400" y="410" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="20" fill="#1f3c88" letter-spacing="3">IMAGE TO COME</text>
</svg>`;

/** Portrait placeholder for people with no likeness: neutral head-and-shoulders silhouette. */
const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
<rect width="400" height="400" fill="#e6ebf7"/>
<circle cx="200" cy="158" r="70" fill="#9db4f0"/>
<path d="M60 400c0-86 63-140 140-140s140 54 140 140z" fill="#9db4f0"/>
</svg>`;

export const PLACEHOLDER_IMAGE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
export const PLACEHOLDER_PORTRAIT = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(portrait)}`;

/** Returns the source if it's usable, otherwise the brand placeholder. */
export function imageOr(src?: string | null): string {
  return src && src.trim() ? src : PLACEHOLDER_IMAGE;
}

/** Returns the portrait if it's usable, otherwise the portrait placeholder. */
export function portraitOr(src?: string | null): string {
  return src && src.trim() ? src : PLACEHOLDER_PORTRAIT;
}