// Towncrier Premium Email Templates (Batch 1: Core Action & Lifecycle Templates)
// Pixel-accurate implementation of the user's custom designs:
// 1. First-time Sign Up: "Hear ye, hear ye! You're in."
// 2. Donation Thank You: "Thank you. You keep the drum beating."
// 3. Token Purchase Receipt: "11 tokens, loaded (one's on us)"
// 4. Inactive Re-engagement: "Gangan dozed off waiting for you"
// 5. Weekly Dispatch: "Talk of the town #12: the rock on your ₦100 note"

import { EmailTemplateData, EmailTemplate } from './email';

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
<svg width="76" height="84" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block; margin:0 auto;">
  <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
  <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
  <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
  <path d="M52 52 C52 86 74 98 74 115 C74 132 52 144 52 180" stroke="#d9a15c" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round" />
  <path d="M150 52 C150 86 128 98 128 115 C128 132 150 144 150 180" stroke="#7d4619" stroke-width="6" fill="none" opacity="0.55" stroke-linecap="round" />
  <path d="M48 48 Q73 115 48 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <path d="M62 48 Q80 115 62 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <path d="M76 48 Q88 115 76 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <path d="M124 48 Q112 115 124 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <path d="M138 48 Q120 115 138 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <path d="M152 48 Q127 115 152 182" stroke="#f0e3c4" stroke-width="2.5" fill="none" opacity="0.8" />
  <ellipse cx="100" cy="188" rx="60" ry="13" fill="#c9331f" />
  <ellipse cx="100" cy="42" rx="60" ry="14" fill="#f0e3c4" stroke="#c9331f" stroke-width="4" />
  <ellipse cx="100" cy="116" rx="30" ry="26" fill="#d9a15c" />
  <circle cx="80" cy="126" r="4.5" fill="#e56a4f" opacity="0.6" />
  <circle cx="120" cy="126" r="4.5" fill="#e56a4f" opacity="0.6" />
  <circle cx="89" cy="110" r="4.2" fill="#1c130c" />
  <circle cx="111" cy="110" r="4.2" fill="#1c130c" />
  <circle cx="90.5" cy="108.5" r="1.4" fill="#ffffff" />
  <circle cx="112.5" cy="108.5" r="1.4" fill="#ffffff" />
  <path d="M94 123 Q100 131 106 123" stroke="#1c130c" stroke-width="3" fill="none" stroke-linecap="round" />
  <path d="M68 116 Q48 94 36 76" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
  <path d="M132 116 Q152 94 164 76" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
</svg>
`;

// Inline Mascot SVG for Sleeping Gangan
const GANGAN_SLEEPING_SVG = `
<svg width="76" height="84" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block; margin:0 auto;">
  <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
  <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
  <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
  <ellipse cx="100" cy="188" rx="60" ry="13" fill="#c9331f" />
  <ellipse cx="100" cy="42" rx="60" ry="14" fill="#f0e3c4" stroke="#c9331f" stroke-width="4" />
  <ellipse cx="100" cy="116" rx="30" ry="26" fill="#d9a15c" />
  <circle cx="80" cy="126" r="4.5" fill="#e56a4f" opacity="0.6" />
  <circle cx="120" cy="126" r="4.5" fill="#e56a4f" opacity="0.6" />
  <!-- Closed sleeping eyes -->
  <path d="M84 112 Q89 116 94 112" stroke="#1c130c" stroke-width="3" fill="none" stroke-linecap="round" />
  <path d="M106 112 Q111 116 116 112" stroke="#1c130c" stroke-width="3" fill="none" stroke-linecap="round" />
  <path d="M96 123 Q100 126 104 123" stroke="#1c130c" stroke-width="2" fill="none" stroke-linecap="round" />
</svg>
`;

// =============================================================
// 1. WELCOME EMAIL: "Hear ye, hear ye! You're in."
// =============================================================
export function generateWelcomeYoureInHtml(data: EmailTemplateData): string {
  const origin = resolveOrigin();
  const recipient = data.recipientName || 'Friend';
  const ctaUrl = `${origin}/`;
  const unsubUrl = data.recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(data.recipientEmail)}` : `${origin}/unsubscribe`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hear ye, hear ye! You're in.</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#EBECEF; font-family:${SANS}; color:#0F131C; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:540px; background-color:#FFFFFF; border-radius:28px; overflow:hidden; box-shadow:0 14px 40px rgba(0,0,0,0.08);" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Blue Hero Header Banner with Gangan and Concentric Wave Rings -->
          <tr>
            <td style="background-color:#2F68FE; padding:32px 28px 24px 28px; position:relative; overflow:hidden;">
              <!-- Concentric sound wave circles radiating from drum -->
              <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:absolute; right:-25px; bottom:-30px; pointer-events:none; opacity:0.25;">
                <circle cx="120" cy="120" r="45" stroke="#FFFFFF" stroke-width="2.5" />
                <circle cx="120" cy="120" r="75" stroke="#FFFFFF" stroke-width="2" />
                <circle cx="120" cy="120" r="105" stroke="#FFFFFF" stroke-width="1.5" />
                <circle cx="120" cy="120" r="135" stroke="#FFFFFF" stroke-width="1" />
              </svg>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="position:relative; z-index:2;">
                <tr>
                  <td>
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <div style="width:20px; height:20px; border-radius:50%; border:2.5px solid #FFFFFF; display:inline-block; margin-right:8px; vertical-align:middle; text-align:center;">
                            <div style="width:8px; height:8px; border-radius:50%; background:#FFFFFF; margin:3.5px auto 0 auto;"></div>
                          </div>
                        </td>
                        <td style="vertical-align:middle;">
                          <span style="font-family:${SANS}; font-size:18px; font-weight:800; color:#FFFFFF; letter-spacing:-0.03em;">towncrier</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right">
                    <span style="display:inline-block; padding:4px 10px; background:rgba(255,255,255,0.2); border-radius:999px; font-family:${MONO}; font-size:10px; font-weight:700; color:#FFFFFF; letter-spacing:0.06em; text-transform:uppercase;">
                      WELCOME
                    </span>
                  </td>
                </tr>
              </table>

              <!-- Main Hero Content -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px; position:relative; z-index:2;">
                <tr>
                  <td style="vertical-align:bottom; width:62%;">
                    <h1 style="font-family:${SANS}; font-size:42px; line-height:0.92; font-weight:900; color:#FFFFFF; margin:0; text-transform:uppercase; letter-spacing:-0.04em;">
                      Hear ye,<br>hear ye!
                    </h1>
                    <div style="font-family:${SERIF}; font-style:italic; font-size:24px; color:#FFFFFF; margin-top:8px;">
                      You're in.
                    </div>
                  </td>
                  <td style="vertical-align:bottom; text-align:center; width:38%;">
                    ${GANGAN_HAPPY_SVG}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:32px 28px;">
              ${data.bodyHtml ? `<div style="font-size:14px; line-height:1.6; color:#4B5565; margin:0 0 24px 0;">${data.bodyHtml}</div>` : `
              <p style="font-size:14px; line-height:1.6; color:#4B5565; margin:0 0 24px 0;">
                Welcome to Towncrier, ${recipient}. I'm Gangan, the talking drum. I'll be your guide, and occasionally your hype man. Here are three good first moves:
              </p>`}

              <!-- Move 01 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px; background:#F5F6F8; border-radius:18px;">
                <tr>
                  <td style="padding:12px; width:72px; vertical-align:middle;">
                    <a href="${data.stories?.[0]?.url || `${origin}/story/night-nigeria-became-independent`}" style="text-decoration:none; display:block;">
                      <img src="${data.stories?.[0]?.image || `${origin}/images/independence/lagos-celebrates-1960.jpg`}" width="68" height="68" alt="${data.stories?.[0]?.title || 'Story 1'}" style="display:block; width:68px; height:68px; border-radius:14px; object-fit:cover;" />
                    </a>
                  </td>
                  <td style="padding:12px 16px 12px 4px; vertical-align:middle;">
                    <div style="font-size:14px; font-weight:800; color:#0F131C; letter-spacing:-0.01em;">
                      <span style="font-family:${MONO}; font-size:12px; font-weight:700; color:#2F68FE; margin-right:6px;">01</span> ${data.stories?.[0]?.title ? `Read: ${data.stories[0].title}` : 'Read a story'}
                    </div>
                    <div style="font-size:12px; color:#555E6D; margin-top:3px; line-height:1.4;">
                      ${data.stories?.[0]?.hook || (data.stories?.[0]?.title ? `Step into ${data.stories[0].title}.` : 'Start with <em>The Night Nigeria Became Independent</em>.')}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Move 02 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px; background:#F5F6F8; border-radius:18px;">
                <tr>
                  <td style="padding:12px; width:72px; vertical-align:middle;">
                    <a href="${data.stories?.[1]?.url || `${origin}/studio`}" style="text-decoration:none; display:block;">
                      <img src="${data.stories?.[1]?.image || `${origin}/images/stories/mansa-musa-catalan.jpg`}" width="68" height="68" alt="${data.stories?.[1]?.title || 'Story 2'}" style="display:block; width:68px; height:68px; border-radius:14px; object-fit:cover;" />
                    </a>
                  </td>
                  <td style="padding:12px 16px 12px 4px; vertical-align:middle;">
                    <div style="font-size:14px; font-weight:800; color:#0F131C; letter-spacing:-0.01em;">
                      <span style="font-family:${MONO}; font-size:12px; font-weight:700; color:#2F68FE; margin-right:6px;">02</span> ${data.stories?.[1]?.title ? `Featured: ${data.stories[1].title}` : 'Ask Gangan'}
                    </div>
                    <div style="font-size:12px; color:#555E6D; margin-top:3px; line-height:1.4;">
                      ${data.stories?.[1]?.hook || (data.stories?.[1]?.title ? `Read the full piece (${data.stories[1].readMinutes || 10} min).` : 'Name any African story in AI Studio. Your first token is on us.')}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Move 03 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px; background:#F5F6F8; border-radius:18px;">
                <tr>
                  <td style="padding:12px; width:72px; vertical-align:middle;">
                    <a href="${data.stories?.[2]?.url || `${origin}/request`}" style="text-decoration:none; display:block;">
                      <img src="${data.stories?.[2]?.image || `${origin}/images/stories/research-2000.jpg`}" width="68" height="68" alt="${data.stories?.[2]?.title || 'Story 3'}" style="display:block; width:68px; height:68px; border-radius:14px; object-fit:cover;" />
                    </a>
                  </td>
                  <td style="padding:12px 16px 12px 4px; vertical-align:middle;">
                    <div style="font-size:14px; font-weight:800; color:#0F131C; letter-spacing:-0.01em;">
                      <span style="font-family:${MONO}; font-size:12px; font-weight:700; color:#2F68FE; margin-right:6px;">03</span> ${data.stories?.[2]?.title ? `Archival: ${data.stories[2].title}` : 'Request one'}
                    </div>
                    <div style="font-size:12px; color:#555E6D; margin-top:3px; line-height:1.4;">
                      ${data.stories?.[2]?.hook || (data.stories?.[2]?.title ? `Explore this archive (${data.stories[2].readMinutes || 12} min).` : 'Tell us what we should dig into next.')}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Primary CTA Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <a href="${ctaUrl}" style="display:block; text-align:center; background-color:#2F68FE; color:#FFFFFF; text-decoration:none; padding:15px 32px; border-radius:999px; font-size:14px; font-weight:700; letter-spacing:0.01em; box-shadow:0 4px 14px rgba(47,104,254,0.3);">
                      Start your first story →
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Footer Signature -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:36px; padding-top:20px; border-top:1px solid #EBECEF;">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <div style="width:16px; height:16px; border-radius:50%; border:2px solid #0F131C; display:inline-block; margin-right:6px; vertical-align:middle; text-align:center;">
                            <div style="width:6px; height:6px; border-radius:50%; background:#0F131C; margin:3px auto 0 auto;"></div>
                          </div>
                        </td>
                        <td style="vertical-align:middle;">
                          <span style="font-size:12px; font-weight:800; color:#0F131C;">Stories that echo.</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="font-size:11px; font-weight:600; color:#737C90; vertical-align:middle;">
                    <a href="${origin}" style="color:#737C90; text-decoration:none; font-weight:700;">Visit website →</a>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:14px; font-size:10px; color:#8C95A6; line-height:1.5;">
                    You're getting this because you just joined Towncrier. <a href="${origin}" style="color:#737C90; text-decoration:underline;">Visit website</a> · <a href="${unsubUrl}" style="color:#737C90; text-decoration:underline;">Unsubscribe</a><br>
                    Towncrier, 14 Broad Street, Lagos Island, Nigeria
                  </td>
                </tr>
              </table>

            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// =============================================================
// 2. DONATION THANK YOU: "Thank you. You keep the drum beating."
// =============================================================
export function generateDonationThankYouHtml(data: EmailTemplateData & { amountFormatted?: string }): string {
  const origin = resolveOrigin();
  const recipient = data.recipientName || 'Patron';
  const amountStr = data.amountFormatted || '10,000';
  const ctaUrl = data.storyUrl || `${origin}/support`;
  const unsubUrl = data.recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(data.recipientEmail)}` : `${origin}/unsubscribe`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You keep the drum beating</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#EBECEF; font-family:${SANS}; color:#0F131C; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:540px; background-color:#FFFFFF; border-radius:24px; overflow:hidden; box-shadow:0 12px 36px rgba(0,0,0,0.06); padding:32px 28px;" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Logo Header -->
          <tr>
            <td>
              <span style="font-family:${SANS}; font-size:18px; font-weight:800; color:#0F131C; letter-spacing:-0.03em;">towncrier</span>
            </td>
          </tr>

          <!-- Giant Display Title -->
          <tr>
            <td style="padding-top:28px;">
              <h1 style="font-family:${SANS}; font-size:52px; line-height:0.9; font-weight:900; color:#0F131C; margin:0; letter-spacing:-0.04em;">
                Thank<br>you.
              </h1>
              <div style="font-family:${SERIF}; font-style:italic; font-size:26px; color:#0F131C; margin-top:8px;">
                You keep the drum beating.
              </div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding-top:20px; font-size:14px; line-height:1.6; color:#161B26;">
              <p style="margin:0 0 20px 0;">
                ${recipient}, your <strong>₦${amountStr}</strong> just landed. Towncrier has no ads, so stories like the Aba Women's War only exist because readers like you chip in. Here's exactly where it goes:
              </p>

              <!-- Budget Breakdown Progress Bar -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:16px;">
                <tr>
                  <td style="height:12px; border-radius:999px; overflow:hidden; background:#E2E6EE; font-size:0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="height:12px;">
                      <tr>
                        <td style="width:45%; background-color:#0F131C;"></td>
                        <td style="width:30%; background-color:#2F68FE;"></td>
                        <td style="width:15%; background-color:#9DB4F0;"></td>
                        <td style="width:10%; background-color:#D0D6E2;"></td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Budget Legend List -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:12px; line-height:2.1; color:#3A4150; margin-bottom:28px;">
                <tr>
                  <td width="16"><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#0F131C;"></span></td>
                  <td>Archive research & licensing</td>
                  <td align="right" style="font-family:${MONO}; font-weight:700;">45%</td>
                </tr>
                <tr>
                  <td width="16"><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#2F68FE;"></span></td>
                  <td>Writers, editors & fact-checkers</td>
                  <td align="right" style="font-family:${MONO}; font-weight:700;">30%</td>
                </tr>
                <tr>
                  <td width="16"><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#9DB4F0;"></span></td>
                  <td>Design, sound & narration</td>
                  <td align="right" style="font-family:${MONO}; font-weight:700;">15%</td>
                </tr>
                <tr>
                  <td width="16"><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#D0D6E2;"></span></td>
                  <td>Keeping the lights on</td>
                  <td align="right" style="font-family:${MONO}; font-weight:700;">10%</td>
                </tr>
              </table>

              <!-- Drum Quote Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF8F5; border:1px solid #EBE4DA; border-radius:18px; padding:16px; margin-bottom:28px;">
                <tr>
                  <td width="64" style="vertical-align:middle; text-align:center;">
                    ${GANGAN_HAPPY_SVG}
                  </td>
                  <td style="vertical-align:middle; padding-left:14px;">
                    <div style="font-family:${SANS}; font-weight:800; font-size:13px; line-height:1.3; color:#1C130C; text-transform:uppercase; letter-spacing:0.02em;">
                      "You're officially a Friend of the Drum. That's a real title. I just made it up."
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Buttons -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:60%;">
                    <a href="${ctaUrl}" style="display:block; text-align:center; background-color:#0F131C; color:#FFFFFF; text-decoration:none; padding:14px 22px; border-radius:999px; font-size:13px; font-weight:700;">
                      See what you funded →
                    </a>
                  </td>
                  <td style="width:40%; text-align:center;">
                    <a href="${origin}/support" style="color:#0F131C; text-decoration:underline; font-size:12px; font-weight:600;">
                      Get your receipt
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Footer -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:36px; padding-top:20px; border-top:1px solid #EBECEF;">
                <tr>
                  <td>
                    <span style="font-size:12px; font-weight:700; color:#0F131C;">Stories that echo.</span>
                  </td>
                  <td align="right" style="font-size:11px; color:#737C90;">
                    <a href="${origin}" style="color:#737C90; text-decoration:none; font-weight:700;">Visit website →</a>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:12px; font-size:10px; color:#9BA3AF; line-height:1.5;">
                    You're getting this because you supported Towncrier · <a href="${origin}" style="color:#737C90; text-decoration:underline;">Visit website</a> · <a href="${unsubUrl}" style="color:#737C90; text-decoration:underline;">Unsubscribe</a><br>
                    Towncrier, 14 Broad Street, Lagos Island, Nigeria
                  </td>
                </tr>
              </table>

            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// =============================================================
// 3. TOKEN RECEIPT: "11 tokens, loaded (one's on us)"
// =============================================================
export function generateTokenReceiptHtml(data: EmailTemplateData & {
  tokenCount?: number;
  priceFormatted?: string;
  receiptNumber?: string;
  totalTokens?: number;
}): string {
  const origin = resolveOrigin();
  const tokenCount = data.tokenCount || 10;
  const totalTokens = data.totalTokens || tokenCount + 1;
  const price = data.priceFormatted || '5,000';
  const receiptNo = data.receiptNumber || `TC-${Date.now().toString().slice(-6)}`;
  const ctaUrl = `${origin}/studio`;
  const unsubUrl = data.recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(data.recipientEmail)}` : `${origin}/unsubscribe`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${totalTokens} tokens, loaded (one's on us)</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#EBECEF; font-family:${SANS}; color:#0F131C; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:540px; background-color:#FFFFFF; border-radius:24px; overflow:hidden; box-shadow:0 12px 36px rgba(0,0,0,0.06); padding:32px 28px;" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Logo & Receipt Meta Header -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <span style="font-family:${SANS}; font-size:18px; font-weight:800; color:#0F131C; letter-spacing:-0.03em;">towncrier</span>
                  </td>
                  <td align="right">
                    <span style="font-family:${MONO}; font-size:11px; color:#737C90;">
                      Receipt #${receiptNo}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Blue Token Coins & Mascot Card -->
          <tr>
            <td style="padding-top:24px;">
              <div style="background-color:#2F68FE; border-radius:20px; padding:24px; text-align:center;">
                <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle; padding-right:12px;">
                      <!-- Styled Token Coins -->
                      <span style="display:inline-block; width:44px; height:44px; border-radius:50%; background:#FFFFFF; border:4px solid #0F131C; text-align:center; line-height:36px; font-size:18px; font-weight:900; color:#0F131C;">₦</span>
                      <span style="display:inline-block; width:44px; height:44px; border-radius:50%; background:#FFFFFF; border:4px solid #0F131C; text-align:center; line-height:36px; font-size:18px; font-weight:900; color:#0F131C; margin-left:-14px;">₦</span>
                    </td>
                    <td style="vertical-align:middle;">
                      ${GANGAN_HAPPY_SVG}
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Title & Subtitle -->
          <tr>
            <td style="padding-top:24px;">
              <h1 style="font-family:${SANS}; font-size:42px; line-height:0.95; font-weight:900; color:#0F131C; margin:0; letter-spacing:-0.03em;">
                ${totalTokens} tokens, loaded.
              </h1>
              <p style="font-size:13px; line-height:1.5; color:#555E6D; margin:8px 0 20px 0;">
                Payment received. Each token turns one prompt into a full interactive story.
              </p>
            </td>
          </tr>

          <!-- Clean Receipt Container -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1.5px solid #0F131C; border-radius:18px; padding:20px; background:#FFFFFF;">
                <tr>
                  <td style="font-family:${MONO}; font-size:10px; color:#737C90;">
                    ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td align="right" style="font-family:${MONO}; font-size:10px; color:#737C90;">
                    Card •••• 4021
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:14px; border-top:1px solid #EBECEF; margin-top:10px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:12px; line-height:2.0; color:#161B26;">
                      <tr>
                        <td>Story token pack × ${tokenCount}</td>
                        <td align="right" style="font-family:${MONO}; font-weight:600;">₦${price}</td>
                      </tr>
                      <tr>
                        <td>Bonus token (first purchase)</td>
                        <td align="right" style="font-family:${MONO}; font-weight:600; color:#2F68FE;">₦0</td>
                      </tr>
                      <tr>
                        <td style="color:#737C90;">VAT (7.5%) included</td>
                        <td align="right" style="font-family:${MONO}; color:#737C90;">₦349</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:16px; border-top:1px solid #EBECEF;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="font-size:11px; font-weight:700; text-transform:uppercase; color:#737C90;">
                          Total paid
                        </td>
                        <td align="right" style="font-family:${SANS}; font-size:26px; font-weight:900; color:#0F131C; letter-spacing:-0.03em;">
                          ₦${price}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA & Token Balance -->
          <tr>
            <td style="padding-top:24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:62%;">
                    <a href="${ctaUrl}" style="display:block; text-align:center; background-color:#0F131C; color:#FFFFFF; text-decoration:none; padding:14px 22px; border-radius:999px; font-size:13px; font-weight:700;">
                      Spend one in AI Studio →
                    </a>
                  </td>
                  <td style="width:38%; text-align:center; font-family:${MONO}; font-size:11px; font-weight:700; color:#737C90;">
                    Balance: ${totalTokens} tokens
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding-top:36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="padding-top:20px; border-top:1px solid #EBECEF;">
                <tr>
                  <td>
                    <span style="font-size:12px; font-weight:700; color:#0F131C;">Stories that echo.</span>
                  </td>
                  <td align="right" style="font-size:11px; color:#737C90;">
                    <a href="${origin}" style="color:#737C90; text-decoration:none; font-weight:700;">Visit website →</a>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:12px; font-size:10px; color:#9BA3AF; line-height:1.5;">
                    This receipt is for your records · <a href="${origin}" style="color:#737C90; text-decoration:underline;">Visit website</a> · <a href="${unsubUrl}" style="color:#737C90; text-decoration:underline;">Unsubscribe</a><br>
                    Towncrier, 14 Broad Street, Lagos Island, Nigeria
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// =============================================================
// 4. RE-ENGAGEMENT: "Gangan dozed off waiting for you"
// =============================================================
export function generateGanganDozedOffHtml(data: EmailTemplateData): string {
  const origin = resolveOrigin();
  const recipient = data.recipientName || 'Friend';
  const ctaUrl = `${origin}/studio`;
  const unsubUrl = data.recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(data.recipientEmail)}` : `${origin}/unsubscribe`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gangan dozed off waiting for you</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#0B0E14; font-family:${SANS}; color:#FFFFFF; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:540px; background-color:#0F131C; border-radius:24px; overflow:hidden; border:1px solid rgba(255,255,255,0.08); padding:32px 28px;" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Logo Header -->
          <tr>
            <td>
              <span style="font-family:${SANS}; font-size:18px; font-weight:800; color:#FFFFFF; letter-spacing:-0.03em;">towncrier</span>
            </td>
          </tr>

          <!-- Night Sky Card with Sleeping Gangan & Crescent Moon -->
          <tr>
            <td style="padding-top:24px;">
              <div style="background-color:#161B26; border-radius:20px; padding:32px 24px; text-align:center; position:relative;">
                <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle; text-align:center;">
                      ${GANGAN_SLEEPING_SVG}
                      <div style="font-family:${MONO}; font-size:13px; font-weight:700; color:#9DB4F0; margin-top:8px;">
                        z z Z
                      </div>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Title & Subtitle -->
          <tr>
            <td style="padding-top:28px;">
              <h1 style="font-family:${SANS}; font-size:38px; line-height:0.95; font-weight:900; color:#FFFFFF; margin:0; letter-spacing:-0.03em;">
                Gangan dozed off<br>
                <span style="font-family:${SERIF}; font-style:italic; font-size:28px; color:#9DB4F0; font-weight:normal;">waiting for you.</span>
              </h1>
              <p style="font-size:13px; line-height:1.6; color:#9BA3AF; margin:14px 0 28px 0;">
                It's been a month, ${recipient}. Four stories have dropped since you last visited. He's been saving you a seat.
              </p>
            </td>
          </tr>

          <!-- Story Drop Cards -->
          <tr>
            <td>
              <!-- Drop 1 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  <td width="72" style="vertical-align:middle;">
                    <img src="${origin}/images/festac/crowd.jpg" alt="FESTAC" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;">
                  </td>
                  <td style="vertical-align:middle; padding-left:10px;">
                    <span style="font-family:${MONO}; font-size:10px; color:#2F68FE; text-transform:uppercase; font-weight:700;">NEW · Culture</span>
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;">FESTAC '77</div>
                    <div style="font-size:11px; color:#737C90;">22 min · When the world came to Lagos</div>
                  </td>
                </tr>
              </table>

              <!-- Drop 2 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  <td width="72" style="vertical-align:middle;">
                    <img src="${origin}/images/stories/emu-war-lewis-gun.jpg" alt="The Emu War" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;">
                  </td>
                  <td style="vertical-align:middle; padding-left:10px;">
                    <span style="font-family:${MONO}; font-size:10px; color:#2F68FE; text-transform:uppercase; font-weight:700;">NEW · Weird</span>
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;">The Emu War</div>
                    <div style="font-size:11px; color:#737C90;">14 min · The birds won</div>
                  </td>
                </tr>
              </table>

              <!-- Drop 3 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  <td width="72" style="vertical-align:middle;">
                    <img src="${origin}/images/stories/research-oil.jpg" alt="1973 Oil Boom" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;">
                  </td>
                  <td style="vertical-align:middle; padding-left:10px;">
                    <span style="font-family:${MONO}; font-size:10px; color:#2F68FE; text-transform:uppercase; font-weight:700;">NEW · History</span>
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;">The 1973 Oil Boom</div>
                    <div style="font-size:11px; color:#737C90;">18 min · Nigeria changed, fast</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <a href="${ctaUrl}" style="display:block; text-align:center; background-color:#FFFFFF; color:#0F131C; text-decoration:none; padding:14px 28px; border-radius:999px; font-size:13px; font-weight:700;">
                      Wake him up →
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:14px; font-size:11px; color:#737C90;">
                    Too many emails? <a href="${origin}" style="color:#9DB4F0; text-decoration:underline;">Switch to monthly</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding-top:36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="padding-top:20px; border-top:1px solid rgba(255,255,255,0.08);">
                <tr>
                  <td>
                    <span style="font-size:12px; font-weight:700; color:#FFFFFF;">Stories that echo.</span>
                  </td>
                  <td align="right" style="font-size:11px; color:#737C90;">
                    <a href="${origin}" style="color:#9DB4F0; text-decoration:none; font-weight:700;">Visit website →</a>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:12px; font-size:10px; color:#737C90; line-height:1.5;">
                    You're getting this because you signed up for Towncrier stories · <a href="${origin}" style="color:#9DB4F0; text-decoration:underline;">Visit website</a> · <a href="${unsubUrl}" style="color:#9DB4F0; text-decoration:underline;">Unsubscribe</a><br>
                    Towncrier, 14 Broad Street, Lagos Island, Nigeria
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// =============================================================
// 5. WEEKLY DISPATCH: "Talk of the town #12: the rock on your ₦100 note"
// =============================================================
export function generateTalkOfTheTownHtml(data: EmailTemplateData & { issueNo?: number }): string {
  const origin = resolveOrigin();
  const issueNo = data.issueNo || 12;
  const ctaUrl = `${origin}/stories`;
  const unsubUrl = data.recipientEmail ? `${origin}/unsubscribe?email=${encodeURIComponent(data.recipientEmail)}` : `${origin}/unsubscribe`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Talk of the Town #${issueNo}: the rock on your ₦100 note</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#0B0E14; font-family:${SANS}; color:#FFFFFF; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:540px; background-color:#0F131C; border-radius:24px; overflow:hidden; border:1px solid rgba(255,255,255,0.08); padding:32px 28px;" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Editorial Masthead Header -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <h1 style="font-family:${SANS}; font-size:46px; line-height:0.88; font-weight:900; color:#FFFFFF; margin:0; text-transform:uppercase; letter-spacing:-0.04em;">
                      Talk of<br>
                      <span style="color:#2F68FE;">the town</span>
                    </h1>
                  </td>
                  <td align="right" style="vertical-align:top;">
                    <div style="font-family:${MONO}; font-size:10px; color:#737C90;">
                      No. ${issueNo} · ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 01: Fact of the Week (Royal Blue Card with Zuma Rock) -->
          <tr>
            <td style="padding-top:28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#2F68FE; border-radius:20px; padding:22px; color:#FFFFFF;">
                <tr>
                  <td>
                    <div style="font-family:${MONO}; font-size:10px; font-weight:700; color:rgba(255,255,255,0.7); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">
                      01 · FACT OF THE WEEK
                    </div>
                    <div style="font-size:20px; line-height:1.25; font-weight:800; margin-bottom:14px;">
                      The rock on your ₦100 note is real. It's Zuma Rock, just outside Abuja.
                    </div>
                    <img src="${origin}/images/stories/admin-placeholder.jpg" alt="Zuma Rock" width="100%" style="display:block; border-radius:12px; max-height:220px; object-fit:cover;">
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 02: Story Pick -->
          <tr>
            <td style="padding-top:24px;">
              <div style="font-family:${MONO}; font-size:10px; color:#737C90; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:10px;">
                02 · STORY PICK
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  <td width="72" style="vertical-align:middle;">
                    <img src="${origin}/images/nollywood/cassette.jpg" alt="Nollywood" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;">
                  </td>
                  <td style="vertical-align:middle; padding-left:12px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;">
                      How Nollywood started with one VHS tape
                    </div>
                    <div style="font-size:11px; color:#737C90; margin-top:2px;">
                      16 min · People, Culture
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 03: Prompt of the Week -->
          <tr>
            <td style="padding-top:24px;">
              <div style="font-family:${MONO}; font-size:10px; color:#737C90; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:10px;">
                03 · PROMPT OF THE WEEK
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF; border-radius:999px; padding:12px 18px;">
                <tr>
                  <td style="font-size:13px; font-weight:600; color:#0F131C;">
                    Tell me how highlife took over Lagos
                  </td>
                  <td align="right" style="width:24px;">
                    <span style="font-size:14px; color:#2F68FE; font-weight:700;">↗</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 04: Gangan's Pun -->
          <tr>
            <td style="padding-top:24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:16px; padding:16px;">
                <tr>
                  <td width="60" style="vertical-align:middle; text-align:center;">
                    ${GANGAN_HAPPY_SVG}
                  </td>
                  <td style="vertical-align:middle; padding-left:14px;">
                    <div style="font-family:${MONO}; font-size:10px; color:#737C90; text-transform:uppercase; margin-bottom:4px;">
                      04 · GANGAN'S PUN
                    </div>
                    <div style="font-family:${SERIF}; font-style:italic; font-size:16px; line-height:1.35; color:#FFFFFF;">
                      "Why did the drum get promoted? It kept beating expectations."
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Primary CTA Button -->
          <tr>
            <td style="padding-top:28px;">
              <a href="${ctaUrl}" style="display:block; text-align:center; background-color:#FFFFFF; color:#0F131C; text-decoration:none; padding:14px 28px; border-radius:999px; font-size:13px; font-weight:700;">
                Visit Towncrier →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding-top:36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="padding-top:20px; border-top:1px solid rgba(255,255,255,0.08);">
                <tr>
                  <td>
                    <span style="font-size:12px; font-weight:700; color:#FFFFFF;">Stories that echo.</span>
                  </td>
                  <td align="right" style="font-size:11px; color:#737C90;">
                    <a href="${origin}" style="color:#9DB4F0; text-decoration:none; font-weight:700;">Visit website →</a>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:12px; font-size:10px; color:#737C90; line-height:1.5;">
                    You're getting this because you signed up for Towncrier stories · <a href="${origin}" style="color:#9DB4F0; text-decoration:underline;">Visit website</a> · <a href="${unsubUrl}" style="color:#9DB4F0; text-decoration:underline;">Unsubscribe</a><br>
                    Towncrier, 14 Broad Street, Lagos Island, Nigeria
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
