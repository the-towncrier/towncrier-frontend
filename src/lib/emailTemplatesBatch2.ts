// Towncrier Premium Email Templates (Batch 2)
// Pixel-accurate implementation of user designs:
// 1. School / Educator Outreach: "History class, but they actually stay awake"
// 2. Referral Program: "Bring a friend, get a token"
// 3. Story Published / Investigation Live: "You asked. We drummed it up."
// 4. Direct / Support Reply: "Re: [Subject]" (Clean threaded answer)
// 5. Story Request Confirmation: "Got it. Your story is in the drum."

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

// Inline Mascot SVG for Gangan holding flying envelopes
const GANGAN_ENVELOPES_SVG = `
<svg width="220" height="110" viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block; margin:0 auto;">
  <!-- Left Flying Envelope -->
  <g transform="translate(18, 22) rotate(-12)">
    <rect x="0" y="0" width="80" height="54" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="3" />
    <path d="M0 0 L40 32 L80 0" stroke="#1e3a8a" stroke-width="3" fill="none" />
    <path d="M0 54 L30 26" stroke="#1e3a8a" stroke-width="2" opacity="0.5" />
    <path d="M80 54 L50 26" stroke="#1e3a8a" stroke-width="2" opacity="0.5" />
  </g>

  <!-- Right Flying Envelope -->
  <g transform="translate(210, 26) rotate(14)">
    <rect x="0" y="0" width="80" height="54" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="3" />
    <path d="M0 0 L40 32 L80 0" stroke="#1e3a8a" stroke-width="3" fill="none" />
    <path d="M0 54 L30 26" stroke="#1e3a8a" stroke-width="2" opacity="0.5" />
    <path d="M80 54 L50 26" stroke="#1e3a8a" stroke-width="2" opacity="0.5" />
  </g>

  <!-- Centered Gangan Drum -->
  <g transform="translate(125, 30) scale(0.65)">
    <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
    <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
    <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
    <ellipse cx="100" cy="188" rx="60" ry="13" fill="#c9331f" />
    <ellipse cx="100" cy="42" rx="60" ry="14" fill="#f0e3c4" stroke="#c9331f" stroke-width="4" />
    <ellipse cx="100" cy="116" rx="30" ry="26" fill="#d9a15c" />
    <circle cx="89" cy="110" r="4.2" fill="#1c130c" />
    <circle cx="111" cy="110" r="4.2" fill="#1c130c" />
    <circle cx="90.5" cy="108.5" r="1.4" fill="#ffffff" />
    <circle cx="112.5" cy="108.5" r="1.4" fill="#ffffff" />
    <path d="M94 123 Q100 131 106 123" stroke="#1c130c" stroke-width="3" fill="none" stroke-linecap="round" />
    <!-- Arms reaching out to envelopes -->
    <path d="M68 116 Q30 90 -10 65" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M132 116 Q170 90 210 65" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
  </g>
</svg>
`;

// Inline Banner for Musical Notes & Cheering Drum
const GANGAN_CELEBRATE_BANNER_SVG = `
<svg width="100%" height="150" viewBox="0 0 520 180" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
  <rect width="520" height="180" rx="12" fill="#1e3a8a" />
  <!-- Musical notes & sparkles -->
  <g stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.85">
    <!-- Double eighth note left -->
    <path d="M60 40 L60 80 M90 32 L90 72 M60 40 L90 32" fill="none" stroke-width="3" />
    <ellipse cx="54" cy="80" rx="8" ry="6" fill="#ffffff" />
    <ellipse cx="84" cy="72" rx="8" ry="6" fill="#ffffff" />
    
    <!-- Sparkles -->
    <path d="M140 35 L140 55 M130 45 L150 45" />
    <path d="M420 40 L420 60 M410 50 L430 50" />
    <!-- Single note right -->
    <path d="M460 70 L460 30 Q475 25 480 40" fill="none" stroke-width="3" />
    <ellipse cx="454" cy="70" rx="8" ry="6" fill="#ffffff" />
    <!-- Squiggles -->
    <path d="M170 110 Q180 100 190 110 T210 110" />
    <path d="M380 120 Q390 110 400 120 T420 120" />
    <path d="M320 30 Q330 20 340 30 T360 30" />
  </g>
  <!-- Mascot in Center -->
  <g transform="translate(225, 45) scale(0.65)">
    <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
    <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
    <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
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
  </g>
</svg>
`;

// Coins & Cheering Gangan Banner
const COINS_GANGAN_BANNER_SVG = `
<svg width="100%" height="150" viewBox="0 0 520 180" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
  <rect width="520" height="180" rx="16" fill="#4338ca" />
  <!-- Coin 1 (Large Silver Disk) -->
  <g transform="translate(130, 85)">
    <circle cx="0" cy="0" r="42" fill="#ffffff" stroke="#1e1b4b" stroke-width="4" />
    <circle cx="0" cy="0" r="30" fill="none" stroke="#1e1b4b" stroke-width="3" />
    <circle cx="0" cy="0" r="18" fill="none" stroke="#1e1b4b" stroke-width="3" />
    <circle cx="0" cy="0" r="6" fill="#1e1b4b" />
  </g>
  <!-- Coin 2 (Medium Silver Disk) -->
  <g transform="translate(195, 92)">
    <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#1e1b4b" stroke-width="3.5" />
    <circle cx="0" cy="0" r="22" fill="none" stroke="#1e1b4b" stroke-width="2.5" />
    <circle cx="0" cy="0" r="12" fill="none" stroke="#1e1b4b" stroke-width="2.5" />
    <circle cx="0" cy="0" r="4" fill="#1e1b4b" />
  </g>
  <!-- Gangan Mascot standing next to coins -->
  <g transform="translate(290, 48) scale(0.62)">
    <ellipse cx="82" cy="202" rx="14" ry="7" fill="#7d4619" />
    <ellipse cx="118" cy="202" rx="14" ry="7" fill="#7d4619" />
    <path d="M40 42 C40 82 66 96 66 115 C66 134 40 148 40 188 L160 188 C160 148 134 134 134 115 C134 96 160 82 160 42 Z" fill="#b8742f" />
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
  </g>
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
// 1. School / Educator Outreach ("History class, but they actually stay awake")
// ============================================================================
export interface HistoryClassEmailData extends EmailTemplateData {
  recipientName?: string;
  senderFirstName?: string;
  senderFullName?: string;
  senderTitle?: string;
  customBody?: string;
  demoMinutes?: number;
}

export function generateHistoryClassHtml(data: HistoryClassEmailData): string {
  const origin = resolveOrigin();
  const recipient = data.recipientName || 'Mrs. Bello';
  const senderFirst = data.senderFirstName || 'Kemi';
  const senderFull = data.senderFullName || 'Omotola Oluwademilade';
  const senderTitle = data.senderTitle || 'Towncrier builder';
  const demoMinutes = data.demoMinutes || 15;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>History class, but they actually stay awake</title>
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
              <!-- Logo -->
              <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 24px;">
                <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                </span>
                towncrier
              </div>

              <!-- Main Title with Italic Serif Accent -->
              <h1 style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 32px; font-weight: 900; line-height: 1.1; letter-spacing: -0.04em; color: #09090b;">
                History class, but they<br>actually <span style="font-family: ${SERIF}; font-weight: 400; font-style: italic; color: #1e3a8a;">stay awake.</span>
              </h1>

              <!-- 3-Photo Visual Collage Grid -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                <tr>
                  <!-- Left Large Image (Festac 77) -->
                  <td width="55%" style="vertical-align: top; padding-right: 6px;">
                    <div style="border-radius: 14px; overflow: hidden; height: 184px; background: #e2e8f0;">
                      <img src="${origin}/images/festac_procession.jpg" alt="Festac 77" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80';" />
                    </div>
                  </td>
                  <!-- Right Column (2 Stacked Images) -->
                  <td width="45%" style="vertical-align: top; padding-left: 6px;">
                    <div style="border-radius: 12px; overflow: hidden; height: 88px; margin-bottom: 8px; background: #cbd5e1;">
                      <img src="${origin}/images/aba_protest.jpg" alt="Aba Women's War" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&auto=format&fit=crop&q=80';" />
                    </div>
                    <div style="border-radius: 12px; overflow: hidden; height: 88px; background: #0f172a;">
                      <img src="${origin}/images/independence_fireworks.jpg" alt="Independence celebration" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=400&auto=format&fit=crop&q=80';" />
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Greeting & Body Copy -->
              <p style="margin: 0 0 16px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #334155;">
                Dear ${recipient},
              </p>
              <p style="margin: 0 0 20px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.65; color: #334155;">
                ${data.customBody || `I’m ${senderFirst}, from Towncrier. We make interactive stories about African history, with archival photos, maps, timelines and narration. Teachers tell us it’s the one lesson nobody checks their phone in. (Well, they do, but it’s to read ahead.)`}
              </p>

              <!-- 3 Metrics Columns -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 24px 0; padding: 18px 0; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0;">
                <tr>
                  <td width="33%" style="vertical-align: top; padding-right: 10px;">
                    <div style="font-family: ${SANS}; font-size: 24px; font-weight: 900; letter-spacing: -0.04em; color: #1e3a8a; line-height: 1.1;">20 min</div>
                    <div style="font-family: ${SANS}; font-size: 12px; line-height: 1.4; color: #64748b; margin-top: 4px;">per story, fits one period</div>
                  </td>
                  <td width="34%" style="vertical-align: top; padding: 0 10px; border-left: 1px solid #f1f5f9; border-right: 1px solid #f1f5f9;">
                    <div style="font-family: ${SANS}; font-size: 22px; font-weight: 900; letter-spacing: -0.04em; color: #1e3a8a; line-height: 1.1;">Imagery</div>
                    <div style="font-family: ${SANS}; font-size: 12px; line-height: 1.4; color: #64748b; margin-top: 4px;">in every single sections and chapters</div>
                  </td>
                  <td width="33%" style="vertical-align: top; padding-left: 10px;">
                    <div style="font-family: ${SANS}; font-size: 22px; font-weight: 900; letter-spacing: -0.04em; color: #1e3a8a; line-height: 1.1;">Sources</div>
                    <div style="font-family: ${SANS}; font-size: 12px; line-height: 1.4; color: #64748b; margin-top: 4px;">cited for every claim</div>
                  </td>
                </tr>
              </table>

              <!-- Callout Pitch -->
              <p style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 14.5px; font-weight: 500; line-height: 1.6; color: #0f172a;">
                Could I show you around in ${demoMinutes} minutes? No slides, just the stories.
              </p>

              <!-- CTAs -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                <tr>
                  <td>
                    <a href="${origin}/request" style="display: inline-block; background-color: #1e3a8a; color: #ffffff; font-family: ${SANS}; font-size: 14px; font-weight: 700; text-decoration: none; padding: 13px 26px; border-radius: 9999px;">
                      Request for a story &rarr;
                    </a>
                  </td>
                  <td style="padding-left: 16px;">
                    <a href="${origin}/" style="font-family: ${SANS}; font-size: 13.5px; font-weight: 700; color: #1e3a8a; text-decoration: none;">
                      Try a story first &#8599;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Sign-off -->
              <div style="font-family: ${SANS}; font-size: 13.5px; line-height: 1.6; color: #334155; margin-bottom: 8px;">
                Warmly,<br>
                <strong style="color: #0f172a;">${senderFull}</strong> · ${senderTitle}
              </div>

              <!-- Footer -->
              ${renderStandardFooter('light', "You're getting this because your school signed up for education updates. Email preferences · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria", data.recipientEmail)}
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
// 2. Referral Program ("Bring a friend, get a token")
// ============================================================================
export interface BringAFriendEmailData extends EmailTemplateData {
  recipientName?: string;
  referralCode?: string;
  friendsCount?: number;
  bonusTokens?: number;
}

export function generateBringAFriendHtml(data: BringAFriendEmailData): string {
  const origin = resolveOrigin();
  const referralCode = data.referralCode || 'TOLU-DRUM';
  const friendsCount = data.friendsCount !== undefined ? data.friendsCount : 2;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bring a friend, get a token</title>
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

              <!-- Top Illustration Hero (Purple with Coins & Drum) -->
              <div style="margin-bottom: 28px; border-radius: 16px; overflow: hidden;">
                ${COINS_GANGAN_BANNER_SVG}
              </div>

              <!-- Headline -->
              <h1 style="margin: 0 0 12px 0; font-family: ${SANS}; font-size: 36px; font-weight: 900; line-height: 1.05; letter-spacing: -0.04em; color: #ffffff;">
                Bring a friend,<br><span style="color: #6366f1;">get a token.</span>
              </h1>

              <!-- Subtitle -->
              <p style="margin: 0 0 28px 0; font-family: ${SANS}; font-size: 14px; line-height: 1.6; color: #94a3b8;">
                Stories hit different when someone’s gasping alongside you. Every friend who joins gets you one AI Studio token. Them too.
              </p>

              <!-- 3 Numbered Steps -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 28px;">
                <tr>
                  <td width="36" style="vertical-align: top; padding-bottom: 18px;">
                    <div style="font-family: ${SANS}; font-size: 28px; font-weight: 900; color: #3b82f6; line-height: 1;">1</div>
                  </td>
                  <td style="vertical-align: middle; padding-bottom: 18px; padding-left: 12px; font-family: ${SANS}; font-size: 14px; font-weight: 600; color: #f1f5f9;">
                    Send your link to someone curious
                  </td>
                </tr>
                <tr>
                  <td width="36" style="vertical-align: top; padding-bottom: 18px; border-top: 1px solid #1e2230; padding-top: 16px;">
                    <div style="font-family: ${SANS}; font-size: 28px; font-weight: 900; color: #3b82f6; line-height: 1;">2</div>
                  </td>
                  <td style="vertical-align: middle; padding-bottom: 18px; padding-left: 12px; font-family: ${SANS}; font-size: 14px; font-weight: 600; color: #f1f5f9; border-top: 1px solid #1e2230; padding-top: 16px;">
                    They sign up and read one story
                  </td>
                </tr>
                <tr>
                  <td width="36" style="vertical-align: top; border-top: 1px solid #1e2230; padding-top: 16px;">
                    <div style="font-family: ${SANS}; font-size: 28px; font-weight: 900; color: #3b82f6; line-height: 1;">3</div>
                  </td>
                  <td style="vertical-align: middle; padding-left: 12px; font-family: ${SANS}; font-size: 14px; font-weight: 600; color: #f1f5f9; border-top: 1px solid #1e2230; padding-top: 16px;">
                    You both get a token. Ask Gangan anything.
                  </td>
                </tr>
              </table>

              <!-- Referral Link Box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #171b26; border-radius: 9999px; border: 1px solid #272c3d; padding: 6px 8px 6px 20px; margin-bottom: 14px;">
                <tr>
                  <td style="font-family: ${MONO}; font-size: 13.5px; font-weight: 600; color: #f8fafc; letter-spacing: -0.01em;">
                    towncrier.ng/i/${referralCode}
                  </td>
                  <td align="right">
                    <a href="${origin}/?ref=${referralCode}" style="display: inline-block; background-color: #4f46e5; color: #ffffff; font-family: ${SANS}; font-size: 13px; font-weight: 700; text-decoration: none; padding: 9px 18px; border-radius: 9999px;">
                      Copy link
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Progress Note -->
              <p style="margin: 0 0 20px 0; font-family: ${SANS}; font-size: 12px; color: #64748b;">
                You've invited ${friendsCount} friend${friendsCount === 1 ? '' : 's'} so far. One more and Gangan does a little dance.
              </p>

              <!-- Footer -->
              ${renderStandardFooter('dark')}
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
// 3. Story Published Notification ("You asked. We drummed it up.")
// ============================================================================
export interface YouAskedWeDrummedItUpEmailData extends EmailTemplateData {
  recipientName?: string;
  requestId?: string;
  voterCount?: number;
  storyTitle?: string;
  storyLocation?: string;
  storyEra?: string;
  storyDuration?: string;
  storyChapters?: string;
  storyImageUrl?: string;
  storySlug?: string;
}

export function generateYouAskedWeDrummedItUpHtml(data: YouAskedWeDrummedItUpEmailData): string {
  const origin = resolveOrigin();
  const name = data.recipientName || 'Curious Reader';
  const reqId = data.requestId || 'R-1184';
  const voters = data.voterCount || 312;
  const title = data.storyTitle || data.headline || 'The Groundnut Pyramids';
  const loc = data.storyLocation || data.category || 'Kano';
  const era = data.storyEra || '1950s';
  const duration = data.storyDuration || (data.readMinutes ? `${data.readMinutes} min` : '10 min');
  const chapters = data.storyChapters || '5 chapters';
  const slug = data.storySlug || 'groundnut-pyramids';
  const storyImg = data.storyImageUrl || data.storyImage || `${origin}/images/kano_pyramids.jpg`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You asked. We drummed it up.</title>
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
              <!-- Celebration Hero Banner -->
              <div style="background-color: #1e3a8a; padding: 18px 24px;">
                ${GANGAN_CELEBRATE_BANNER_SVG}
              </div>

              <div style="padding: 28px 32px 0 32px;">
                <!-- Tag -->
                <div style="font-family: ${MONO}; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1e3a8a; margin-bottom: 8px;">
                  REQUEST #${reqId} · PUBLISHED
                </div>

                <!-- Headline -->
                <h1 style="margin: 0 0 16px 0; font-family: ${SANS}; font-size: 34px; font-weight: 900; line-height: 1.05; letter-spacing: -0.04em; color: #09090b;">
                  You asked.<br>We drummed it up.
                </h1>

                <!-- Body -->
                ${data.bodyHtml ? `<div style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #475569;">${data.bodyHtml}</div>` : `
                <p style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #475569;">
                  ${name}, ${voters} people voted for your question. Our researchers spent six weeks in the archive. It’s live.
                </p>`}

                <!-- Featured Story Card -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1.5px solid #09090b; border-radius: 18px; overflow: hidden; margin-bottom: 24px;">
                  <tr>
                    <td width="42%" style="vertical-align: top; background: #e2e8f0;">
                      <img src="${storyImg}" alt="${title}" style="width: 100%; height: 160px; object-fit: cover; display: block;" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80';" />
                    </td>
                    <td width="58%" style="vertical-align: top; padding: 18px 20px; background: #ffffff;">
                      <div style="font-family: ${MONO}; font-size: 11px; font-weight: 600; color: #64748b; margin-bottom: 6px;">
                        ${loc} · ${era}
                      </div>
                      <div style="font-family: ${SANS}; font-size: 20px; font-weight: 900; line-height: 1.15; letter-spacing: -0.03em; color: #09090b; margin-bottom: 8px;">
                        ${title}
                      </div>
                      <div style="font-family: ${SANS}; font-size: 12px; color: #64748b; margin-bottom: 12px;">
                        Requested by you. Credited to you, too.
                      </div>
                      <div style="font-family: ${MONO}; font-size: 11.5px; font-weight: 600; color: #09090b;">
                        ${duration} · ${chapters}
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Primary CTA Button -->
                <div style="margin-bottom: 16px;">
                  <a href="${origin}/story/${slug}" style="display: block; text-align: center; background-color: #09090b; color: #ffffff; font-family: ${SANS}; font-size: 14.5px; font-weight: 700; text-decoration: none; padding: 14px 24px; border-radius: 9999px;">
                    Read your story &rarr;
                  </a>
                </div>

                <!-- Secondary Link -->
                <div style="text-align: center; font-family: ${SANS}; font-size: 12.5px; color: #64748b; margin-bottom: 24px;">
                  Tell whoever got you curious: <a href="${origin}/story/${slug}" style="color: #1e3a8a; font-weight: 700; text-decoration: underline;">share the story</a>
                </div>

                <!-- Footer -->
                ${renderStandardFooter('light', "You're getting this because you requested this story. Email preferences · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria", data.recipientEmail)}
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
// 4. Support / Direct Reply ("Re: [Subject]")
// ============================================================================
export interface AdminDirectReplyEmailData extends EmailTemplateData {
  recipientName?: string;
  senderName?: string;
  subject?: string;
  replyContent?: string;
  originalMessage?: string;
  originalDate?: string;
}

export function generateAdminReplyHtml(data: AdminDirectReplyEmailData): string {
  const origin = resolveOrigin();
  const name = data.recipientName || 'Reader';
  const sender = data.senderName || 'Towncrier Support';
  const originalDate = data.originalDate || data.quotedDate || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const originalMessage = data.originalMessage || data.quotedMessage || '';
  const subj = data.subject || data.quotedSubject || 'Your message to Towncrier';
  const displaySubject = subj.toLowerCase().startsWith('re:') ? subj : `Re: ${subj}`;
  const replyBody = data.bodyHtml || data.replyContent;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${displaySubject}</title>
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
              <!-- Logo -->
              <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 24px;">
                <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                </span>
                towncrier
              </div>

              <!-- Greeting -->
              <p style="margin: 0 0 16px 0; font-family: ${SANS}; font-size: 15px; color: #1e293b;">
                Hi ${name},
              </p>

              <!-- Dynamic Reply Body -->
              <div style="font-family: ${SANS}; font-size: 14.5px; line-height: 1.65; color: #334155; margin-bottom: 24px;">
                ${replyBody || `
                  <p style="margin: 0 0 16px 0;">
                    Thank you for reaching out to us. We have received your message and wanted to get back to you directly.
                  </p>
                  <p style="margin: 0 0 8px 0;">
                    If you have any further questions or observations about our stories, reply right here to keep the conversation going.
                  </p>
                `}
              </div>

              <!-- CTA Button -->
              <div style="margin-bottom: 28px;">
                <a href="${origin}/" style="display: inline-block; background-color: #ffffff; color: #0f172a; border: 1.5px solid #0f172a; font-family: ${SANS}; font-size: 13.5px; font-weight: 700; text-decoration: none; padding: 11px 24px; border-radius: 9999px;">
                  Visit the website &rarr;
                </a>
              </div>

              <!-- Quoted Thread (If present) -->
              ${originalMessage ? `
              <div style="border-left: 2px solid #cbd5e1; padding-left: 16px; margin: 24px 0; font-family: ${SANS}; font-size: 12.5px; line-height: 1.55; color: #64748b;">
                <div style="margin-bottom: 6px;">
                  On ${originalDate}, ${name} wrote:
                </div>
                <div style="font-style: italic;">
                  “${originalMessage}”
                </div>
              </div>` : ''}

              <!-- Sign-off -->
              <div style="font-family: ${SANS}; font-size: 13.5px; line-height: 1.6; color: #334155; margin-top: 16px;">
                Warmly,<br>
                <strong style="color: #0f172a;">${sender}</strong>
              </div>

              <!-- Footer -->
              ${renderStandardFooter('light', "This is a reply to your message to hello@thetowncrier.fyi. Email preferences · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria", data.recipientEmail)}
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
// 5. Story Request Confirmation ("Got it. Your story is in the drum.")
// ============================================================================
export interface StoryInTheDrumEmailData extends EmailTemplateData {
  recipientName?: string;
  requestId?: string;
  requestText?: string;
  category?: string;
  date?: string;
}

export function generateStoryInTheDrumHtml(data: StoryInTheDrumEmailData): string {
  const origin = resolveOrigin();
  const name = data.recipientName || 'Curious Reader';
  const reqId = data.requestId || 'R-1184';
  const reqText = data.requestText || data.requestTopic || data.headline || data.storyTitle || 'How did Kano end up with pyramids made of groundnuts?';
  const cat = data.category || data.requestCategory || 'Places';
  const dateStr = data.date || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Got it. Your story is in the drum.</title>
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
              <!-- Logo -->
              <div style="font-family: ${SANS}; font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 24px;">
                <span style="display: inline-block; vertical-align: middle; margin-right: 6px;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="3"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.5"/></svg>
                </span>
                towncrier
              </div>

              <!-- Top Illustration (Envelopes + Mascot) -->
              <div style="background-color: #e0e7ff; border-radius: 16px; padding: 18px 0; margin-bottom: 24px;">
                ${GANGAN_ENVELOPES_SVG}
              </div>

              <!-- Headline -->
              <h1 style="margin: 0 0 14px 0; font-family: ${SANS}; font-size: 34px; font-weight: 900; line-height: 1.05; letter-spacing: -0.04em; color: #09090b;">
                Got it. Your story<br>is in the drum.
              </h1>

              <!-- Subtitle -->
              ${data.bodyHtml ? `<div style="margin: 0 0 20px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #475569;">${data.bodyHtml}</div>` : `
              <p style="margin: 0 0 20px 0; font-family: ${SANS}; font-size: 14.5px; line-height: 1.6; color: #475569;">
                Hi ${name}, thanks for the request. Here’s exactly what you asked us:
              </p>`}

              <!-- Quoted Request Card -->
              <div style="background-color: #f1f5f9; border-radius: 16px; padding: 24px; margin-bottom: 28px;">
                <div style="font-family: ${SERIF}; font-style: italic; font-size: 22px; line-height: 1.35; color: #0f172a; margin-bottom: 16px;">
                  “${reqText}”
                </div>
                <div style="font-family: ${MONO}; font-size: 11px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: #64748b;">
                  REQUEST #${reqId} · ${cat} · ${dateStr}
                </div>
              </div>

              <!-- Progress Stepper: What Happens Next -->
              <div style="margin-bottom: 24px;">
                <div style="font-family: ${SANS}; font-size: 12px; font-weight: 700; color: #64748b; margin-bottom: 12px;">
                  What happens next
                </div>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="25%" style="padding-right: 4px;">
                      <div style="height: 4px; background-color: #1e3a8a; border-radius: 2px; margin-bottom: 8px;"></div>
                      <div style="font-family: ${SANS}; font-size: 12px; font-weight: 800; color: #1e3a8a;">
                        &#10003; Received
                      </div>
                    </td>
                    <td width="25%" style="padding: 0 4px;">
                      <div style="height: 4px; background-color: #cbd5e1; border-radius: 2px; margin-bottom: 8px;"></div>
                      <div style="font-family: ${SANS}; font-size: 12px; font-weight: 500; color: #64748b;">
                        Researching
                      </div>
                    </td>
                    <td width="25%" style="padding: 0 4px;">
                      <div style="height: 4px; background-color: #cbd5e1; border-radius: 2px; margin-bottom: 8px;"></div>
                      <div style="font-family: ${SANS}; font-size: 12px; font-weight: 500; color: #64748b;">
                        In production
                      </div>
                    </td>
                    <td width="25%" style="padding-left: 4px;">
                      <div style="height: 4px; background-color: #cbd5e1; border-radius: 2px; margin-bottom: 8px;"></div>
                      <div style="font-family: ${SANS}; font-size: 12px; font-weight: 500; color: #64748b;">
                        Published
                      </div>
                    </td>
                  </tr>
                </table>
              </div>

              <!-- Explanatory Copy -->
              <p style="margin: 0 0 24px 0; font-family: ${SANS}; font-size: 13.5px; line-height: 1.6; color: #475569;">
                The more votes a request gets, the sooner we start digging. Share it and it moves up the list.
              </p>

              <!-- Action Buttons -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 24px;">
                <tr>
                  <td>
                    <a href="${origin}/request#request-${reqId}" style="display: inline-block; background-color: #1e3a8a; color: #ffffff; font-family: ${SANS}; font-size: 14px; font-weight: 700; text-decoration: none; padding: 13px 24px; border-radius: 9999px;">
                      Track your request &rarr;
                    </a>
                  </td>
                  <td style="padding-left: 12px;">
                    <a href="${origin}/request#request-${reqId}" style="display: inline-block; background-color: #ffffff; color: #0f172a; border: 1.5px solid #0f172a; font-family: ${SANS}; font-size: 14px; font-weight: 700; text-decoration: none; padding: 12px 22px; border-radius: 9999px;">
                      Share for votes
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Footer -->
              ${renderStandardFooter('light', "You're getting this because you requested a story on Towncrier. Email preferences · Unsubscribe<br>Towncrier, 14 Broad Street, Lagos Island, Nigeria", data.recipientEmail)}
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
