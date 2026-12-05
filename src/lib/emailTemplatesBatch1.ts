// Towncrier Premium Email Templates (Batch 1: Core Action & Lifecycle Templates)
// Pixel-accurate implementation of the user's custom designs:
// 1. First-time Sign Up: "Hear ye, hear ye! You're in."
// 2. Donation Thank You: "Thank you. You keep the drum beating."
// 3. Token Purchase Receipt: "N tokens, loaded"
// 4. Inactive Re-engagement: "Gangan dozed off waiting for you"
// 5. Weekly Dispatch: "Talk of the town"

import { EmailTemplateData, EmailTemplate } from './email';
import { optional } from './emailMerge';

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

type Story = NonNullable<EmailTemplateData['stories']>[number];

// One "first move" row in the welcome email: a real story when one is passed, else a generic action with no image.
function welcomeMove(i: number, data: EmailTemplateData, prefix: string, fallbackLabel: string, fallbackHook: string, fallbackUrl: string): string {
  const s: Story | undefined = data.stories?.[i];
  const url = s?.url || fallbackUrl;
  const label = s?.title ? `${prefix}: ${s.title}` : fallbackLabel;
  const hook = s ? s.hook || (s.readMinutes ? `${s.readMinutes} min read.` : '') : fallbackHook;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:${i === 2 ? 24 : 12}px; background:#F5F6F8; border-radius:18px;">
                <tr>
                  ${s?.image ? `<td style="padding:12px; width:72px; vertical-align:middle;">
                    <a href="${url}" style="text-decoration:none; display:block;">
                      <img src="${s.image}" width="68" height="68" alt="${s.title}" style="display:block; width:68px; height:68px; border-radius:14px; object-fit:cover;" />
                    </a>
                  </td>` : ''}
                  <td style="padding:12px 16px 12px ${s?.image ? 4 : 16}px; vertical-align:middle;">
                    <a href="${url}" style="text-decoration:none; display:block;">
                    <div style="font-size:14px; font-weight:800; color:#0F131C; letter-spacing:-0.01em;">
                      <span style="font-family:${MONO}; font-size:12px; font-weight:700; color:#2F68FE; margin-right:6px;">0${i + 1}</span> ${label}
                    </div>
                    ${hook ? `<div style="font-size:12px; color:#555E6D; margin-top:3px; line-height:1.4;">
                      ${hook}
                    </div>` : ''}
                    </a>
                  </td>
                </tr>
              </table>`;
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
  // The server fills this per reader with a signed link.
  const unsubUrl = '{{unsubscribe_url}}';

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

              ${welcomeMove(0, data, 'Read', 'Read a story', 'Pick any story from the library.', `${origin}/stories`)}
              ${welcomeMove(1, data, 'Featured', 'Ask Gangan', 'Name any African story in AI Studio.', `${origin}/studio`)}
              ${welcomeMove(2, data, 'Archival', 'Request one', 'Tell us what we should dig into next.', `${origin}/request`)}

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
  const amountStr = data.amountFormatted;
  const ctaUrl = data.storyUrl || `${origin}/support`;
  // The server fills this per reader with a signed link.
  const unsubUrl = '{{unsubscribe_url}}';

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
                ${recipient}, your ${amountStr ? `<strong>₦${amountStr}</strong> ` : ''}support just landed. Towncrier has no ads, so our stories only exist because readers like you chip in.
              </p>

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
// 3. TOKEN RECEIPT: "N tokens, loaded"
// =============================================================
export function generateTokenReceiptHtml(data: EmailTemplateData & {
  tokenCount?: number;
  priceFormatted?: string;
  receiptNumber?: string;
}): string {
  const origin = resolveOrigin();
  const tokenCount = data.tokenCount;
  const tokensLeft = data.tokensLeft;
  const price = data.priceFormatted;
  const receiptNo = data.receiptNumber;
  const ctaUrl = `${origin}/studio`;
  // The server fills this per reader with a signed link.
  const unsubUrl = '{{unsubscribe_url}}';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${tokenCount ? `${tokenCount} tokens` : 'Tokens'}, loaded</title>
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
                  ${receiptNo ? `<td align="right">
                    <span style="font-family:${MONO}; font-size:11px; color:#737C90;">
                      Receipt #${receiptNo}
                    </span>
                  </td>` : ''}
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
                ${tokenCount ? `${tokenCount} tokens` : 'Tokens'}, loaded.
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
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:14px; border-top:1px solid #EBECEF; margin-top:10px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:12px; line-height:2.0; color:#161B26;">
                      ${tokenCount ? `<tr>
                        <td>Story token pack × ${tokenCount}</td>
                        ${price ? `<td align="right" style="font-family:${MONO}; font-weight:600;">₦${price}</td>` : ''}
                      </tr>` : ''}
                    </table>
                  </td>
                </tr>
                ${price ? `<tr>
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
                </tr>` : ''}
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
                  ${tokensLeft !== undefined && tokensLeft !== '' ? `<td style="width:38%; text-align:center; font-family:${MONO}; font-size:11px; font-weight:700; color:#737C90;">
                    ${optional('tokens_left', `Balance: ${tokensLeft} tokens`)}
                  </td>` : ''}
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
  const drops = (data.stories || []).slice(0, 3);
  const recipient = data.recipientName || 'Friend';
  const ctaUrl = `${origin}/studio`;
  // The server fills this per reader with a signed link.
  const unsubUrl = '{{unsubscribe_url}}';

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
                ${recipient}, ${drops.length ? `here ${drops.length === 1 ? 'is 1 story' : `are ${drops.length} stories`} you may have missed` : 'there are new stories waiting for you'}. He's been saving you a seat.
              </p>
            </td>
          </tr>

          ${drops.length ? `<!-- Story Drop Cards -->
          <tr>
            <td style="padding-bottom:12px;">
              ${drops.map((st) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  ${st.image ? `<td width="72" style="vertical-align:middle;">
                    <a href="${st.url}"><img src="${st.image}" alt="${st.title}" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;"></a>
                  </td>` : ''}
                  <td style="vertical-align:middle; padding-left:10px;">
                    <span style="font-family:${MONO}; font-size:10px; color:#2F68FE; text-transform:uppercase; font-weight:700;">NEW${st.category ? ` · ${st.category}` : ''}</span>
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;"><a href="${st.url}" style="color:#FFFFFF; text-decoration:none;">${st.title}</a></div>
                    ${st.readMinutes || st.hook ? `<div style="font-size:11px; color:#737C90;">${[st.readMinutes ? `${st.readMinutes} min` : '', st.hook || ''].filter(Boolean).join(' · ')}</div>` : ''}
                  </td>
                </tr>
              </table>`).join('')}
            </td>
          </tr>
` : ''}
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
                    Too many emails? <a href="${unsubUrl}" style="color:#9DB4F0; text-decoration:underline;">Unsubscribe</a>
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
// 5. WEEKLY DISPATCH: "Talk of the town"
// =============================================================
export function generateTalkOfTheTownHtml(data: EmailTemplateData): string {
  const origin = resolveOrigin();
  const pickTitle = data.storyTitle;
  const pickImg = data.storyImageUrl || data.storyImage;
  const pickUrl = data.storyUrl || (data.storySlug ? `${origin}/story/${data.storySlug}` : `${origin}/stories`);
  const pickMeta = [data.storyDuration || (data.readMinutes ? `${data.readMinutes} min` : ''), data.category].filter(Boolean).join(' · ');
  const ctaUrl = `${origin}/stories`;
  // The server fills this per reader with a signed link.
  const unsubUrl = '{{unsubscribe_url}}';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.subject || 'Talk of the Town'}</title>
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
                      ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${data.headline ? `<!-- Section 01: Fact of the Week -->
          <tr>
            <td style="padding-top:28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#2F68FE; border-radius:20px; padding:22px; color:#FFFFFF;">
                <tr>
                  <td>
                    <div style="font-family:${MONO}; font-size:10px; font-weight:700; color:rgba(255,255,255,0.7); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px;">
                      FACT OF THE WEEK
                    </div>
                    <div style="font-size:20px; line-height:1.25; font-weight:800;">
                      ${data.headline}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
` : ''}
          ${pickTitle ? `<!-- Section 02: Story Pick -->
          <tr>
            <td style="padding-top:24px;">
              <div style="font-family:${MONO}; font-size:10px; color:#737C90; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:10px;">
                STORY PICK
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:12px;">
                <tr>
                  ${pickImg ? `<td width="72" style="vertical-align:middle;">
                    <a href="${pickUrl}"><img src="${pickImg}" alt="${pickTitle}" width="64" height="48" style="display:block; border-radius:10px; object-fit:cover;"></a>
                  </td>` : ''}
                  <td style="vertical-align:middle; padding-left:12px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF;">
                      <a href="${pickUrl}" style="color:#FFFFFF; text-decoration:none;">${pickTitle}</a>
                    </div>
                    ${pickMeta ? `<div style="font-size:11px; color:#737C90; margin-top:2px;">
                      ${pickMeta}
                    </div>` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
` : ''}
          ${data.storyPrompt ? `<!-- Section 03: Prompt of the Week -->
          <tr>
            <td style="padding-top:24px;">
              <div style="font-family:${MONO}; font-size:10px; color:#737C90; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:10px;">
                PROMPT OF THE WEEK
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF; border-radius:999px; padding:12px 18px;">
                <tr>
                  <td style="font-size:13px; font-weight:600; color:#0F131C;">
                    ${data.storyPrompt}
                  </td>
                  <td align="right" style="width:24px;">
                    <span style="font-size:14px; color:#2F68FE; font-weight:700;">↗</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
` : ''}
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
                      GANGAN'S PUN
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
