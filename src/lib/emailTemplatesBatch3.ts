// Towncrier Premium Email Templates (Batch 3)
// Pixel-accurate implementation of user designs:
// 11. Curated Shelf: "Four stories that sound fake (they're not)" / "Wait... What?"
// 12. Reading Reminder / Incomplete Story: "You missed a beat, Tolu."
// 13. AI Studio Generation Ready: "Your story is ready. Hot off the drum."
// 14. Major Story Launch: "Drum roll, please: FESTAC '77 is live"

import { EmailTemplateData } from './email';

const FONT_HEAD = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
`;
const SANS = "'Inter Tight', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

function resolveOrigin(): string {
  return typeof window !== 'undefined' && window.location?.origin && !window.location.origin.includes('localhost')
    ? window.location.origin
    : 'https://thetowncrier.fyi';
}

// Inline Mascot SVG for Gangan (Happy / Waving)
const GANGAN_HAPPY_SVG = `
<svg width="60" height="68" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block; margin:0 auto;">
  <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
  <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
  <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
  <path d="M52 52 C52 86 74 98 74 115 C74 132 52 144 52 180" stroke="#d9a15c" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round" />
  <path d="M150 52 C150 86 128 98 128 115 C128 132 150 144 150 180" stroke="#7d4619" stroke-width="6" fill="none" opacity="0.55" stroke-linecap="round" />
  <ellipse cx="100" cy="188" rx="60" ry="13" fill="#c9331f" />
  <ellipse cx="100" cy="42" rx="60" ry="14" fill="#f0e3c4" stroke="#c9331f" stroke-width="4" />
  <ellipse cx="100" cy="116" rx="30" ry="26" fill="#d9a15c" />
  <circle cx="89" cy="110" r="4.2" fill="#1c130c" />
  <circle cx="111" cy="110" r="4.2" fill="#1c130c" />
  <circle cx="90.5" cy="108.5" r="1.4" fill="#ffffff" />
  <circle cx="112.5" cy="108.5" r="1.4" fill="#ffffff" />
  <path d="M94 123 Q100 131 106 123" stroke="#1c130c" stroke-width="3" fill="none" stroke-linecap="round" />
  <path d="M68 116 Q48 88 32 64" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
  <path d="M132 116 Q152 88 168 64" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
</svg>
`;

function renderStandardFooter(theme: 'light' | 'dark' = 'light', customReason?: string, recipientEmail?: string): string {
  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const origin = typeof window !== 'undefined' && window.location?.origin && !window.location.origin.includes('localhost')
    ? window.location.origin
    : 'https://thetowncrier.fyi';
  const unsubUrl = recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(recipientEmail)}` : `${origin}/unsubscribe`;

  const rawReason = customReason || "You're getting this because you signed up for Towncrier stories. Visit website · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria";
  const reasonText = rawReason
    .replace(/Email preferences|Preferences/gi, `<a href="${origin}" style="color: inherit; text-decoration: underline;">Visit website</a>`)
    .replace(/Unsubscribe/gi, `<a href="${unsubUrl}" style="color: inherit; text-decoration: underline;">Unsubscribe</a>`);

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top: 36px; padding-top: 24px; border-top: 1px solid ${isDark ? '#27272a' : '#e2e8f0'};">
      <tr>
        <td style="font-family: ${SANS}; font-size: 13px; font-weight: 700; color: ${isDark ? '#ffffff' : '#0f172a'};">
          <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
          </span>
          Stories that echo.
        </td>
        <td align="right" style="font-family: ${SANS}; font-size: 11px; font-weight: 600; color: ${textColor};">
          <a href="${origin}" style="color: inherit; text-decoration: none; font-weight: 700;">Visit website →</a>
        </td>
      </tr>
      <tr>
        <td colspan="2" style="font-family: ${SANS}; font-size: 11px; line-height: 1.5; color: ${textColor}; padding-top: 16px;">
          ${reasonText}
        </td>
      </tr>
    </table>
  `;
}

// ============================================================================
// 11. Curated Shelf: "Four stories that sound fake (they're not)"
// ============================================================================
export interface TheWeirdShelfEmailData extends EmailTemplateData {
  recipientName?: string;
  shelfTitle?: string;
  countInShelf?: number;
}

export function generateTheWeirdShelfHtml(data: TheWeirdShelfEmailData): string {
  const origin = resolveOrigin();
  const shelfCount = data.countInShelf || 11;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Four stories that sound fake (they’re not)</title>
  ${FONT_HEAD}
</head>
<body style="margin: 0; padding: 0; background-color: #e2e8f0; font-family: ${SANS}; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #e2e8f0; padding: 24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 580px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
          <tr>
            <td style="padding: 36px 32px 32px 32px;">
              <!-- Header Row -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 24px;">
                <tr>
                  <td>
                    <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #0f172a;">
                      <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                      </span>
                      towncrier
                    </div>
                  </td>
                  <td align="right" style="font-family: ${MONO}; font-size: 11px; font-weight: 600; color: #64748b; letter-spacing: 0.04em;">
                    The weird shelf
                  </td>
                </tr>
              </table>

              <!-- Main Headline: "Wait... What?" -->
              <div style="margin-bottom: 18px;">
                <div style="font-family: ${SANS}; font-size: 44px; font-weight: 900; line-height: 0.95; letter-spacing: -0.04em; color: #4f46e5;">
                  Wait...
                </div>
                <div style="font-family: ${SANS}; font-size: 52px; font-weight: 900; line-height: 0.95; letter-spacing: -0.04em; color: #09090b;">
                  What?
                </div>
              </div>

              <!-- Subtitle -->
              <p style="margin: 0 0 28px 0; font-family: ${SANS}; font-size: 14px; line-height: 1.55; color: #475569;">
                Four stories from the archive that sound completely made up. Every one is documented.
              </p>

              <!-- 2x2 Grid of 4 Stories -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                <!-- Row 1: The Emu War & The Dancing Plague -->
                <tr>
                  <!-- Card 1 -->
                  <td width="50%" style="padding-right: 8px; padding-bottom: 20px; vertical-align: top;">
                    <a href="${origin}/story/the-emu-war" style="text-decoration: none; color: inherit; display: block;">
                      <div style="position: relative; border-radius: 14px; overflow: hidden; height: 140px; background: #e2e8f0; margin-bottom: 10px;">
                        <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&auto=format&fit=crop&q=80" alt="The Emu War" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        <div style="position: absolute; top: 10px; left: 10px; width: 22px; height: 22px; border-radius: 999px; background: #ffffff; color: #09090b; font-family: ${SANS}; font-size: 12px; font-weight: 800; text-align: center; line-height: 22px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
                          1
                        </div>
                      </div>
                      <div style="font-family: ${SANS}; font-size: 14.5px; font-weight: 800; color: #09090b; line-height: 1.2;">
                        The Emu War
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11px; color: #64748b; margin-top: 3px;">
                        Australia · 1932
                      </div>
                    </a>
                  </td>

                  <!-- Card 2 -->
                  <td width="50%" style="padding-left: 8px; padding-bottom: 20px; vertical-align: top;">
                    <a href="${origin}/story/the-dancing-plague" style="text-decoration: none; color: inherit; display: block;">
                      <div style="position: relative; border-radius: 14px; overflow: hidden; height: 140px; background: #e2e8f0; margin-bottom: 10px;">
                        <img src="https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400&auto=format&fit=crop&q=80" alt="The Dancing Plague" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        <div style="position: absolute; top: 10px; left: 10px; width: 22px; height: 22px; border-radius: 999px; background: #ffffff; color: #09090b; font-family: ${SANS}; font-size: 12px; font-weight: 800; text-align: center; line-height: 22px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
                          2
                        </div>
                      </div>
                      <div style="font-family: ${SANS}; font-size: 14.5px; font-weight: 800; color: #09090b; line-height: 1.2;">
                        The Dancing Plague
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11px; color: #64748b; margin-top: 3px;">
                        Strasbourg · 1518
                      </div>
                    </a>
                  </td>
                </tr>

                <!-- Row 2: The Molasses Flood & Keep Right Day -->
                <tr>
                  <!-- Card 3 -->
                  <td width="50%" style="padding-right: 8px; vertical-align: top;">
                    <a href="${origin}/story/the-molasses-flood" style="text-decoration: none; color: inherit; display: block;">
                      <div style="position: relative; border-radius: 14px; overflow: hidden; height: 140px; background: #e2e8f0; margin-bottom: 10px;">
                        <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80" alt="The Molasses Flood" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        <div style="position: absolute; top: 10px; left: 10px; width: 22px; height: 22px; border-radius: 999px; background: #ffffff; color: #09090b; font-family: ${SANS}; font-size: 12px; font-weight: 800; text-align: center; line-height: 22px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
                          3
                        </div>
                      </div>
                      <div style="font-family: ${SANS}; font-size: 14.5px; font-weight: 800; color: #09090b; line-height: 1.2;">
                        The Molasses Flood
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11px; color: #64748b; margin-top: 3px;">
                        Boston · 1919
                      </div>
                    </a>
                  </td>

                  <!-- Card 4 -->
                  <td width="50%" style="padding-left: 8px; vertical-align: top;">
                    <a href="${origin}/story/nigeria-switched-road-sides-1972" style="text-decoration: none; color: inherit; display: block;">
                      <div style="position: relative; border-radius: 14px; overflow: hidden; height: 140px; background: #e2e8f0; margin-bottom: 10px;">
                        <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&auto=format&fit=crop&q=80" alt="Keep Right Day" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                        <div style="position: absolute; top: 10px; left: 10px; width: 22px; height: 22px; border-radius: 999px; background: #ffffff; color: #09090b; font-family: ${SANS}; font-size: 12px; font-weight: 800; text-align: center; line-height: 22px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
                          4
                        </div>
                      </div>
                      <div style="font-family: ${SANS}; font-size: 14.5px; font-weight: 800; color: #09090b; line-height: 1.2;">
                        Keep Right Day
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11px; color: #64748b; margin-top: 3px;">
                        Nigeria · 1972
                      </div>
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Bottom Callout Banner -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #4f46e5; border-radius: 18px; padding: 18px 24px; margin-bottom: 20px;">
                <tr>
                  <td style="font-family: ${SANS}; font-size: 16px; font-weight: 800; color: #ffffff;">
                    The full weird shelf has ${shelfCount} more.
                  </td>
                  <td align="right">
                    <a href="${origin}/" style="display: inline-block; background-color: #09090b; color: #ffffff; font-family: ${SANS}; font-size: 13.5px; font-weight: 700; text-decoration: none; padding: 10px 20px; border-radius: 9999px; white-space: nowrap;">
                      Browse it &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Footer -->
              ${renderStandardFooter('light', undefined, data.recipientEmail)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// ============================================================================
// 12. Reading Reminder / Incomplete Story: "You missed a beat, Tolu."
// ============================================================================
export interface YouMissedABeatEmailData extends EmailTemplateData {
  recipientName?: string;
  storyTitle?: string;
  storyEra?: string;
  storyRegion?: string;
  storyImageUrl?: string;
  storySlug?: string;
  unfinishedNote?: string;
}

export function generateYouMissedABeatHtml(data: YouMissedABeatEmailData): string {
  const origin = resolveOrigin();
  const name = data.recipientName || 'Reader';
  const title = data.storyTitle || data.headline || 'The Aba Women’s War';
  const era = data.storyEra || 'Nov – Dec 1929';
  const region = data.storyRegion || data.category || 'Southeast Nigeria';
  const slug = data.storySlug || 'aba-women-riot-1929';
  const note = data.bodyHtml || data.unfinishedNote || 'You were right in the middle of something good. Gangan kept your spot warm.';
  const storyImg = data.storyImageUrl || data.storyImage || `${origin}/images/aba_protest.jpg`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You missed a beat, ${name}</title>
  ${FONT_HEAD}
</head>
<body style="margin: 0; padding: 0; background-color: #090a0f; font-family: ${SANS}; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #090a0f; padding: 24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Dark Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 580px; background-color: #11141d; border-radius: 20px; overflow: hidden; border: 1px solid #1e2230;">
          <tr>
            <td style="padding: 36px 32px 32px 32px;">
              <!-- Logo -->
              <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #ffffff; margin-bottom: 24px;">
                <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                </span>
                towncrier
              </div>

              <!-- Headline -->
              <h1 style="margin: 0 0 16px 0; font-family: ${SANS}; font-size: 38px; font-weight: 900; line-height: 1.05; letter-spacing: -0.04em; color: #ffffff;">
                You missed<br>a beat, ${name}.
              </h1>

              <!-- Subtitle -->
              <div style="margin: 0 0 28px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #94a3b8;">
                ${note}
              </div>

              <!-- Featured Story Preview Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #171b26; border-radius: 18px; overflow: hidden; border: 1px solid #272c3d; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 0;">
                    <div style="height: 220px; overflow: hidden; background: #1e2230;">
                      <img src="${storyImg}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop&q=80';" />
                    </div>
                    <div style="padding: 20px 24px;">
                      <div style="font-family: ${MONO}; font-size: 11px; font-weight: 600; color: #60a5fa; letter-spacing: 0.04em; margin-bottom: 6px;">
                        ${era} · ${region}
                      </div>
                      <div style="font-family: ${SANS}; font-size: 22px; font-weight: 900; color: #ffffff; letter-spacing: -0.03em;">
                        ${title}
                      </div>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Primary CTA Button -->
              <div style="text-align: center; margin-bottom: 14px;">
                <a href="${origin}/story/${slug}" style="display: block; background-color: #f1f5f9; color: #090a0f; font-family: ${SANS}; font-size: 14.5px; font-weight: 800; text-decoration: none; padding: 14px 28px; border-radius: 9999px;">
                  Read story &rarr;
                </a>
              </div>

              <!-- Microcopy -->
              <div style="text-align: center; font-family: ${SANS}; font-size: 12px; color: #64748b; margin-bottom: 24px;">
                Your spot is saved. Gangan kept it warm.
              </div>

              <!-- Footer -->
              ${renderStandardFooter('dark', undefined, data.recipientEmail)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// ============================================================================
// 13. AI Studio Generation Ready: "Your story is ready. Hot off the drum."
// ============================================================================
export interface AiStudioStoryReadyEmailData extends EmailTemplateData {
  recipientName?: string;
  storyPrompt?: string;
  storyTitle?: string;
  storySlug?: string;
  chapters?: string[];
  tokensLeft?: number;
  storyImageUrl?: string;
  storyId?: string;
}

export function generateAiStudioStoryReadyHtml(data: AiStudioStoryReadyEmailData): string {
  const origin = resolveOrigin();
  const promptText = (data.storyPrompt || data.headline || 'Historical Archive').trim();
  const title = (data.storyTitle || data.headline || 'Your Generated Story').trim();
  const tokensLeft = typeof data.tokensLeft === 'number' ? data.tokensLeft : 9;
  const targetUrl = data.storySlug
    ? `${origin}/story/${data.storySlug}`
    : (data.storyId ? `${origin}/story/${data.storyId}` : `${origin}/studio`);

  // Robust chapter normalization - ensure no undefined or empty values leak into the HTML
  const rawChapters = Array.isArray(data.chapters) ? data.chapters : [];
  let cleanChapters = rawChapters
    .map((ch: any) => {
      if (typeof ch === 'string') return ch.trim();
      if (ch && typeof ch === 'object') return (ch.title || ch.name || ch.kicker || '').trim();
      return '';
    })
    .filter((ch: string) => Boolean(ch) && ch !== 'undefined' && ch.toLowerCase() !== 'undefined');

  if (cleanChapters.length === 0) {
    cleanChapters = [
      'The Awakening & Conviction',
      'The Flashpoint & Struggle',
      'The Lasting Mark & Echoes',
    ];
  }

  // Determine layout: if > 3 chapters, use balanced 2-column; otherwise clean single-column
  const isMultiCol = cleanChapters.length > 3;
  const col1 = isMultiCol ? cleanChapters.slice(0, Math.ceil(cleanChapters.length / 2)) : cleanChapters;
  const col2 = isMultiCol ? cleanChapters.slice(Math.ceil(cleanChapters.length / 2)) : [];

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your story is ready. Hot off the drum.</title>
  ${FONT_HEAD}
</head>
<body style="margin: 0; padding: 0; background-color: #e2e8f0; font-family: ${SANS}; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #e2e8f0; padding: 24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 580px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
          <tr>
            <td style="padding: 0 0 32px 0;">
              <!-- Blue Hero Header -->
              <div style="background-color: #2563eb; padding: 32px 32px 54px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 24px;">
                  <tr>
                    <td>
                      <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #ffffff;">
                        <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                        </span>
                        towncrier
                      </div>
                    </td>
                    <td align="right" style="font-family: ${MONO}; font-size: 11px; font-weight: 700; color: #bfdbfe; letter-spacing: 0.08em; text-transform: uppercase;">
                      AI STUDIO
                    </td>
                  </tr>
                </table>

                <h1 style="margin: 0; font-family: ${SANS}; font-size: 44px; font-weight: 900; line-height: 1.0; letter-spacing: -0.04em; color: #ffffff;">
                  Your story<br>is ready.
                </h1>
                <div style="font-family: ${SERIF}; font-style: italic; font-size: 24px; color: #bfdbfe; margin-top: 6px;">
                  Hot off the drum.
                </div>
              </div>

              <!-- Overlapping White Generated Story Card -->
              <div style="padding: 0 24px; margin-top: -36px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #ffffff; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); border: 1px solid #e2e8f0;">
                  <tr>
                    <td style="padding: 0;">
                      <!-- Generated Cover Art -->
                      <div style="position: relative; height: 210px; background: #1e3a8a; overflow: hidden;">
                        <img src="${data.storyImageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80'}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80';" />
                        <div style="position: absolute; bottom: 12px; left: 14px; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); padding: 5px 12px; border-radius: 999px; font-family: ${MONO}; font-size: 11px; color: #ffffff;">
                          You asked: “${promptText}”
                        </div>
                      </div>

                      <div style="padding: 24px 24px 28px 24px;">
                        <!-- Story Title -->
                        <h2 style="margin: 0 0 18px 0; font-family: ${SANS}; font-size: 24px; font-weight: 900; letter-spacing: -0.03em; color: #09090b;">
                          ${title}
                        </h2>

                        <!-- Chapter Breakdown (Balanced Columns or Clean List) -->
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 24px;">
                          <tr>
                            <td width="${isMultiCol ? '50%' : '100%'}" style="vertical-align: top; ${isMultiCol ? 'padding-right: 8px;' : ''}">
                              ${col1.map((ch, idx) => `
                                <div style="font-family: ${SANS}; font-size: 13px; color: #334155; margin-bottom: 10px; line-height: 1.4;">
                                  <strong style="color: #2563eb; font-family: ${MONO}; font-size: 11px; margin-right: 6px;">0${idx + 1}</strong> ${ch}
                                </div>
                              `).join('')}
                            </td>
                            ${isMultiCol ? `
                            <td width="50%" style="vertical-align: top; padding-left: 8px;">
                              ${col2.map((ch, idx) => `
                                <div style="font-family: ${SANS}; font-size: 13px; color: #334155; margin-bottom: 10px; line-height: 1.4;">
                                  <strong style="color: #2563eb; font-family: ${MONO}; font-size: 11px; margin-right: 6px;">0${col1.length + idx + 1}</strong> ${ch}
                                </div>
                              `).join('')}
                            </td>
                            ` : ''}
                          </tr>
                        </table>

                        <!-- CTA Button -->
                        <div style="text-align: center;">
                          <a href="${targetUrl}" style="display: block; background-color: #2563eb; color: #ffffff; font-family: ${SANS}; font-size: 14.5px; font-weight: 700; text-decoration: none; padding: 14px 24px; border-radius: 9999px;">
                            Open your story &rarr;
                          </a>
                        </div>
                      </div>
                    </td>
                  </tr>
                </table>
              </div>

              <!-- Token Status Row -->
              <div style="padding: 20px 32px 0 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="font-family: ${SANS}; font-size: 12.5px; color: #64748b;">
                      <span style="color: #10b981; font-weight: 700;">&#10003; 1 token used</span> · ${tokensLeft} left
                    </td>
                    <td align="right">
                      <a href="${origin}/" style="font-family: ${SANS}; font-size: 12.5px; font-weight: 700; color: #2563eb; text-decoration: none;">
                        Ask Gangan another
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Footer -->
                ${renderStandardFooter('light', "You're getting this because you created a story in AI Studio. Email preferences · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria", data.recipientEmail)}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// ============================================================================
// 14. Major Story Launch: "Drum roll, please: FESTAC '77 is live"
// ============================================================================
export interface MajorStoryLaunchEmailData extends EmailTemplateData {
  recipientName?: string;
  storyTitle?: string;
  storySubtitle?: string;
  storyDuration?: string;
  storyChapters?: string;
  storySlug?: string;
  storyImageUrl?: string;
  drumQuote?: string;
}

export function generateMajorStoryLaunchHtml(data: MajorStoryLaunchEmailData): string {
  const origin = resolveOrigin();
  const title = data.storyTitle || data.headline || "FESTAC '77";
  const subtitle = data.storySubtitle || (data.headline && data.headline !== title ? data.headline : 'When the world came to Lagos.');
  const duration = data.storyDuration || (data.readMinutes ? `${data.readMinutes} min` : '22 min');
  const chapters = data.storyChapters || '6 chapters';
  const slug = data.storySlug || 'festac-77-african-renaissance';
  const drumQuote = data.drumQuote || '“I’ve been drumming about this one for months. Chapter 4 has a costume parade. That’s all I’ll say.”';
  const storyImg = data.storyImageUrl || data.storyImage || `${origin}/images/festac_procession.jpg`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Drum roll, please: ${title} is live</title>
  ${FONT_HEAD}
</head>
<body style="margin: 0; padding: 0; background-color: #090a0f; font-family: ${SANS}; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #090a0f; padding: 24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Dark Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 580px; background-color: #11141d; border-radius: 20px; overflow: hidden; border: 1px solid #1e2230;">
          <tr>
            <td style="padding: 0 0 32px 0;">
              <!-- Hero Photo Banner with Overlay Title -->
              <div style="position: relative; height: 320px; background: #1e2230; overflow: hidden;">
                <img src="${storyImg}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80';" />
                <div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(17,20,29,0.95) 100%);"></div>

                <!-- Top Navbar inside banner -->
                <div style="position: absolute; top: 24px; left: 24px; right: 24px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="font-family: ${SANS}; font-size: 19px; font-weight: 800; color: #ffffff;">
                        <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                        </span>
                        towncrier
                      </td>
                      <td align="right">
                        <span style="background-color: #eab308; color: #000000; font-family: ${MONO}; font-size: 10.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.05em;">
                          NEW STORY
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>

                <!-- Big Headline over bottom of image -->
                <div style="position: absolute; bottom: 20px; left: 24px; right: 24px;">
                  <h1 style="margin: 0; font-family: ${SANS}; font-size: 52px; font-weight: 900; line-height: 0.95; letter-spacing: -0.04em; color: #ffffff; text-transform: uppercase;">
                    ${title}
                  </h1>
                  <div style="font-family: ${SERIF}; font-style: italic; font-size: 22px; color: #cbd5e1; margin-top: 6px;">
                    ${subtitle}
                  </div>
                </div>
              </div>

              <div style="padding: 24px 32px 0 32px;">
                <!-- Section Lead -->
                <h2 style="margin: 0 0 12px 0; font-family: ${SANS}; font-size: 22px; font-weight: 900; color: #ffffff;">
                  Drum roll, please.
                </h2>
                ${data.bodyHtml ? `<div style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #94a3b8;">${data.bodyHtml}</div>` : `
                <p style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #94a3b8;">
                  Four weeks. Tens of thousands of artists. A brand-new theatre shaped like a general’s cap. It was postponed so many times it practically had a loyalty card, and then it became legendary.
                </p>`}

                <!-- 3 Feature Points -->
                <div style="margin-bottom: 28px; border-top: 1px solid #1e2230;">
                  <div style="padding: 12px 0; border-bottom: 1px solid #1e2230; font-family: ${SANS}; font-size: 13.5px; color: #f1f5f9; display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 16px;">🖼️</span>
                    <span>Colour photography from the festival</span>
                  </div>
                  <div style="padding: 12px 0; border-bottom: 1px solid #1e2230; font-family: ${SANS}; font-size: 13.5px; color: #f1f5f9; display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 16px;">🎧</span>
                    <span>Music you can play as you read</span>
                  </div>
                  <div style="padding: 12px 0; border-bottom: 1px solid #1e2230; font-family: ${SANS}; font-size: 13.5px; color: #f1f5f9; display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 16px;">🗺️</span>
                    <span>A map of every country that came</span>
                  </div>
                </div>

                <!-- CTA Row -->
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                  <tr>
                    <td>
                      <a href="${origin}/story/${slug}" style="display: inline-block; background-color: #f8fafc; color: #090a0f; font-family: ${SANS}; font-size: 14px; font-weight: 800; text-decoration: none; padding: 13px 26px; border-radius: 9999px;">
                        Start the story &rarr;
                      </a>
                    </td>
                    <td style="padding-left: 16px; font-family: ${MONO}; font-size: 12px; color: #64748b;">
                      &#9201; ${duration} · ${chapters}
                    </td>
                  </tr>
                </table>

                <!-- Drum Mascot Quote Card -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #171b26; border-radius: 18px; padding: 18px; border: 1px solid #272c3d; margin-bottom: 20px;">
                  <tr>
                    <td width="70" style="vertical-align: middle;">
                      ${GANGAN_HAPPY_SVG}
                    </td>
                    <td style="vertical-align: middle; padding-left: 12px;">
                      <div style="font-family: ${SANS}; font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.45; margin-bottom: 4px;">
                        ${drumQuote}
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11px; color: #64748b;">
                        Gangan, resident drum
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Footer -->
                ${renderStandardFooter('dark', undefined, data.recipientEmail)}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
