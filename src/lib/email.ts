import { recordOutboxEmail, cleanEmailSnippet } from './data';
import { apiUrl } from './api';
export interface EmailAttachment {
  filename: string;
  content: string; // base64
}

export interface EmailPayload {
  templateId?: string;
  templateName?: string;
  kind?: string;
  to: string | string[];
  from?: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: EmailAttachment[];
  /** Where reader replies should land. Defaults to VITE_RESEND_REPLY_TO. */
  replyTo?: string;
  headers?: Record<string, string>;
  adminName?: string;
}

export interface EmailTemplateData {
  storyTitle?: string;
  storyImage?: string;
  storyImageUrl?: string;
  storyUrl?: string;
  storySlug?: string;
  storyLocation?: string;
  storyEra?: string;
  storyRegion?: string;
  storyDuration?: string;
  storyChapters?: string;
  storySubtitle?: string;
  drumQuote?: string;
  unfinishedNote?: string;
  storyPrompt?: string;
  chapters?: string[];
  tokensLeft?: number;
  countInShelf?: number;
  issueNo?: number;
  readMinutes?: string | number;
  category?: string;
  headline?: string;
  bodyHtml?: string;
  replyContent?: string;
  customBody?: string;
  recipientName?: string;
  recipientEmail?: string;
  amountFormatted?: string;
  tokenCount?: number;
  totalTokens?: number;
  priceFormatted?: string;
  receiptNumber?: string;
  ctaText?: string;
  requestText?: string;
  requestTopic?: string;
  requestCategory?: string;
  requestId?: string;
  date?: string;
  referralCode?: string;
  friendsCount?: number;
  voterCount?: number;
  senderName?: string;
  senderFirstName?: string;
  senderFullName?: string;
  senderTitle?: string;
  subject?: string;
  /** Multi-story support for templates that showcase multiple stories */
  stories?: Array<{
    title: string;
    image: string;
    url: string;
    readMinutes?: string | number;
    category?: string;
    hook?: string;
    slug?: string;
  }>;
  /** Reply mode: the reader's original message, quoted under the reply */
  quotedMessage?: string;
  originalMessage?: string;
  quotedSubject?: string;
  quotedDate?: string;
  originalDate?: string;
  quotedContext?: string;
  /** Sign-off name shown under replies */
  signature?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  badge: string;
  style: string;
  description: string;
  category?: string;
  /** Swatch colours shown on the template picker card */
  swatch?: [string, string, string];
  /** Capability flags for dynamic compose UI */
  supportsMultipleStories?: boolean;
  supportsFeaturedStory?: boolean;
  supportsFinance?: boolean;
  supportsRequest?: boolean;
  generateHtml: (data: EmailTemplateData) => string;
}

// Helper to ensure all image URLs are absolute so email clients and preview iframes render them cleanly
function resolveImageUrl(imgUrl?: string): string {
  if (!imgUrl) return '';
  if (imgUrl.startsWith('http://') || imgUrl.startsWith('https://') || imgUrl.startsWith('data:')) {
    return imgUrl;
  }
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://towncrier.ng';
  return `${origin}${imgUrl.startsWith('/') ? '' : '/'}${imgUrl}`;
}

// Inline SVG of Gangan, the friendly talking drum mascot
const GANGAN_MASCOT_SVG = `
<svg width="22" height="22" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; display: inline-block;">
  <ellipse cx="82" cy="202" rx="12" ry="6" fill="#7d4619" />
  <ellipse cx="118" cy="202" rx="12" ry="6" fill="#7d4619" />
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
  <path d="M94 124 Q100 130 106 124" stroke="#1c130c" stroke-width="2.5" fill="none" stroke-linecap="round" />
  <path d="M68 116 Q52 104 46 88" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
  <path d="M132 116 Q148 104 154 88" stroke="#b8742f" stroke-width="6" fill="none" stroke-linecap="round" />
</svg>
`;

// =============================================================
// SHARED DESIGN TOKENS & TYPOGRAPHY
// =============================================================
const FONT_HEAD = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
`;
const SERIF = "'Instrument Serif', Georgia, 'Times New Roman', serif";
const SANS = "'Inter Tight', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

// Official Towncrier Ripple Mark SVG (scalable)
function renderRippleMark(fill = '#2F68FE', stroke = '#9DB4F0', size = 32): string {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; display: inline-block;">
      <circle cx="20" cy="20" r="6.5" fill="${fill}" />
      <circle cx="20" cy="20" r="12" stroke="${fill}" stroke-width="3.2" />
      <path d="M20 2.5 A17.5 17.5 0 1 1 7.6 7.6" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" opacity="0.7" />
    </svg>
  `;
}


// =============================================================
// ACCOUNT SECURITY: RESPONSIVE 6-DIGIT EMAIL VERIFICATION OTP
// =============================================================
export function generateEmailVerificationHtml(data: {
  recipientName?: string;
  code: string;
}): string {
  const name = data.recipientName || 'Reader';
  const code = data.code || '123456';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Towncrier Verification Code: ${code}</title>
  ${FONT_HEAD}
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100% !important; background-color: #0B0E14; }
    body, table, td, p, h1, h2, h3, div, span, a {
      max-width: 100% !important;
      word-break: break-word !important;
      overflow-wrap: break-word !important;
    }
    @media only screen and (max-width: 600px) {
      .email-card { width: 100% !important; border-radius: 16px !important; }
      .pad-box { padding-left: 20px !important; padding-right: 20px !important; }
      .code-display { font-size: 30px !important; letter-spacing: 6px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #0B0E14; font-family: ${SANS}; -webkit-font-smoothing: antialiased; color: #FFFFFF;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0B0E14; padding: 32px 12px;">
    <tr>
      <td align="center">
        <!-- Main Responsive Card (Max 540px) -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" class="email-card" style="max-width: 540px; width: 100%; background-color: #111520; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.08); overflow: hidden; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);">
          
          <!-- Top Royal Blue Hero Banner -->
          <tr>
            <td style="background-color: #2F68FE; padding: 36px 28px 30px; text-align: center;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding-bottom: 12px;">
                    <span style="display: inline-block; padding: 4px 14px; background: rgba(255, 255, 255, 0.18); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 999px; font-family: ${MONO}; font-size: 10px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.1em; text-transform: uppercase;">
                      ACCOUNT SECURITY · VERIFICATION
                    </span>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-bottom: 14px;">
                    ${GANGAN_MASCOT_SVG}
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <h1 style="margin: 0; font-family: ${SANS}; font-size: 26px; line-height: 1.2; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em;">
                      Confirm Your Email
                    </h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td class="pad-box" style="padding: 32px 32px 24px;">
              <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: #E2E1E8;">
                Welcome to Towncrier, <strong>${name}</strong>! We're thrilled to welcome you to the living archive.
              </p>
              <p style="margin: 0 0 24px; font-size: 14px; line-height: 1.6; color: #9A98A8;">
                Enter the 6-digit confirmation code below in the verification window to activate your account and claim your <strong>2 free starter story tokens</strong>:
              </p>

              <!-- 6-Digit Code Container -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0 0 24px;">
                <tr>
                  <td align="center" style="background-color: #191F2E; border: 1.5px dashed #2F68FE; border-radius: 16px; padding: 22px 16px;">
                    <span class="code-display" style="font-family: ${MONO}; font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #9DB4F0; display: inline-block;">
                      ${code}
                    </span>
                    <p style="margin: 8px 0 0; font-family: ${MONO}; font-size: 11px; color: #64748B; text-transform: uppercase; letter-spacing: 0.08em;">
                      Expires in 15 minutes
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #64748B;">
                If you did not request this verification code, you can safely disregard this email.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="pad-box" style="padding: 20px 32px; background-color: #0E121A; border-top: 1px solid rgba(255, 255, 255, 0.05); text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #64748B; font-family: ${MONO};">
                Towncrier Living Archive · <a href="https://thetowncrier.fyi" style="color: #9DB4F0; text-decoration: none;">thetowncrier.fyi</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}


import {
  generateWelcomeYoureInHtml,
  generateDonationThankYouHtml,
  generateTokenReceiptHtml,
  generateGanganDozedOffHtml,
  generateTalkOfTheTownHtml,
} from './emailTemplatesBatch1';

import {
  generateHistoryClassHtml,
  generateBringAFriendHtml,
  generateYouAskedWeDrummedItUpHtml,
  generateAdminReplyHtml,
  generateStoryInTheDrumHtml,
} from './emailTemplatesBatch2';

import {
  generateTheWeirdShelfHtml,
  generateYouMissedABeatHtml,
  generateAiStudioStoryReadyHtml,
  generateMajorStoryLaunchHtml,
} from './emailTemplatesBatch3';

export const EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'admin-direct-reply',
    name: 'Support: Direct Reader Reply',
    badge: 'Support · Direct Reply',
    style: 'admin-direct-reply',
    category: 'reply',
    description: 'Crisp conversational response with key bullet insights, website link, and original quoted reader thread.',
    swatch: ['#FFFFFF', '#0F172A', '#64748B'],
    generateHtml: generateAdminReplyHtml,
  },
  {
    id: 'welcome-youre-in',
    name: 'Welcome: You\'re In',
    badge: 'Lifecycle · Welcome',
    style: 'welcome-youre-in',
    category: 'welcome',
    description: 'Vivid royal blue banner, waving drum mascot, 3 onboarding action cards, and clean typography.',
    swatch: ['#2F68FE', '#FFFFFF', '#0F131C'],
    supportsMultipleStories: true,
    generateHtml: generateWelcomeYoureInHtml,
  },
  {
    id: 'donation-thank-you',
    name: 'Donation: Keep Drum Beating',
    badge: 'Donor · Thank You',
    style: 'donation-thank-you',
    category: 'thank_you',
    description: 'Editorial thank you display, budget progress breakdown bar, Friend of the Drum quote, and receipts.',
    swatch: ['#0F131C', '#2F68FE', '#9DB4F0'],
    supportsFinance: true,
    generateHtml: generateDonationThankYouHtml,
  },
  {
    id: 'token-receipt',
    name: 'Receipt: Tokens Loaded',
    badge: 'Finance · Receipt',
    style: 'token-receipt',
    category: 'receipt',
    description: '3 story token coins with Gangan, stylized line-item receipt card, and instant studio CTA.',
    swatch: ['#2F68FE', '#0F131C', '#FFFFFF'],
    supportsFinance: true,
    generateHtml: generateTokenReceiptHtml,
  },
  {
    id: 'story-in-the-drum',
    name: 'Story Request: In The Drum',
    badge: 'Request · Confirmation',
    style: 'story-in-the-drum',
    category: 'request',
    description: 'Flying envelope banner with Gangan, quoted request card, 4-stage progress tracker, and tracking buttons.',
    swatch: ['#E0E7FF', '#1E3A8A', '#09090B'],
    supportsRequest: true,
    generateHtml: generateStoryInTheDrumHtml,
  },
  {
    id: 'you-asked-drummed-it-up',
    name: 'Story Published: We Drummed It Up',
    badge: 'Community · Published',
    style: 'you-asked-drummed-it-up',
    category: 'request',
    description: 'Midnight celebration banner with musical notes, request badge, archival story card, and direct read button.',
    swatch: ['#1E3A8A', '#09090B', '#FFFFFF'],
    supportsFeaturedStory: true,
    supportsRequest: true,
    generateHtml: generateYouAskedWeDrummedItUpHtml,
  },
  {
    id: 'bring-a-friend-token',
    name: 'Referral: Bring a Friend, Get Token',
    badge: 'Growth · Referral',
    style: 'bring-a-friend-token',
    category: 'referral',
    description: 'Dark luxury card, purple coin disk banner with Gangan, 3-step referral breakdown, and copy link pill.',
    swatch: ['#11141D', '#6366F1', '#3B82F6'],
    generateHtml: generateBringAFriendHtml,
  },
  {
    id: 'ai-studio-story-ready',
    name: 'AI Studio: Your Story Is Ready',
    badge: 'Studio · Hot Off Drum',
    style: 'ai-studio-story-ready',
    category: 'studio',
    description: 'Vivid royal blue header, white card with custom cover illustration, 6-chapter breakdown, and token counter.',
    swatch: ['#2563EB', '#FFFFFF', '#09090B'],
    supportsFeaturedStory: true,
    generateHtml: generateAiStudioStoryReadyHtml,
  },
  {
    id: 'gangan-dozed-off',
    name: 'Re-engagement: Gangan Dozed Off',
    badge: 'Retention · Inactive',
    style: 'gangan-dozed-off',
    category: 'reengagement',
    description: 'Midnight sky with sleeping Gangan mascot, 3 drop cards (FESTAC, Emu War, Oil Boom), and wake up button.',
    swatch: ['#0F131C', '#161B26', '#9DB4F0'],
    supportsMultipleStories: true,
    generateHtml: generateGanganDozedOffHtml,
  },
  {
    id: 'you-missed-a-beat',
    name: 'Reading: You Missed A Beat',
    badge: 'Retention · Incomplete',
    style: 'you-missed-a-beat',
    category: 'reengagement',
    description: 'Dark luxury card, pick up where you left off, featured Aba Women\'s War card, and warm spot message.',
    swatch: ['#11141D', '#60A5FA', '#F1F5F9'],
    supportsFeaturedStory: true,
    generateHtml: generateYouMissedABeatHtml,
  },
  {
    id: 'talk-of-the-town',
    name: 'Dispatch: Talk of the Town',
    badge: 'Weekly · Masthead',
    style: 'talk-of-the-town',
    category: 'dispatch',
    description: 'Condensed newspaper masthead, Zuma Rock fact card, Nollywood pick, prompt search pill, and drum pun.',
    swatch: ['#0F131C', '#2F68FE', '#FFFFFF'],
    supportsFeaturedStory: true,
    generateHtml: generateTalkOfTheTownHtml,
  },
  {
    id: 'the-weird-shelf',
    name: 'Curated: The Weird Shelf (Wait... What?)',
    badge: 'Curated · Weird Shelf',
    style: 'the-weird-shelf',
    category: 'dispatch',
    description: '2x2 grid of 4 bizarre historical stories (Emu War, Dancing Plague, Molasses, Keep Right Day) & shelf CTA.',
    swatch: ['#4F46E5', '#09090B', '#FFFFFF'],
    supportsMultipleStories: true,
    generateHtml: generateTheWeirdShelfHtml,
  },
  {
    id: 'history-class-stay-awake',
    name: 'Education: History Class Pitch',
    badge: 'Education · Outreach',
    style: 'history-class-stay-awake',
    category: 'dispatch',
    description: '3-photo archival collage, bold headline, 3 metric proof points (20 min, Imagery, Sources), and 15-min pitch.',
    swatch: ['#1E3A8A', '#E2E8F0', '#09090B'],
    supportsFeaturedStory: true,
    generateHtml: generateHistoryClassHtml,
  },
  {
    id: 'major-story-launch-festac',
    name: 'Launch: Drum Roll (FESTAC \'77)',
    badge: 'Launch · Flagship Drop',
    style: 'major-story-launch-festac',
    category: 'dispatch',
    description: 'Cinematic full-bleed hero photo, NEW STORY pill, festival feature checklist, and Gangan drum quote card.',
    swatch: ['#11141D', '#EAB308', '#FFFFFF'],
    supportsFeaturedStory: true,
    generateHtml: generateMajorStoryLaunchHtml,
  },
];

export const REPLY_TEMPLATES: EmailTemplate[] = [
  EMAIL_TEMPLATES[0], // admin-direct-reply
];


export async function sendVerificationCodeEmail(data: {
  email: string;
  name?: string;
  code: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateEmailVerificationHtml({
    recipientName: data.name || data.email.split('@')[0],
    code: data.code,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: `Your Towncrier verification code: ${data.code}`,
    html,
    templateId: 'email-verification',
    templateName: 'Security: Account Verification OTP',
    kind: 'verification',
    adminName: 'Automated · Account Verification',
  });
}

export async function sendWelcomeEmail(data: { email: string; name?: string }): Promise<{ success: boolean; error?: string }> {
  const html = generateWelcomeYoureInHtml({
    recipientName: data.name || data.email.split('@')[0],
    recipientEmail: data.email,
  });
  return sendEmailWithResend({
    to: [data.email],
    from: 'Gangan at Towncrier <hello@thetowncrier.fyi>',
    subject: "Hear ye, hear ye! You're in.",
    html,
    templateId: 'welcome-youre-in',
    templateName: "Welcome: You're In",
    kind: 'welcome',
    adminName: 'Automated · Sign Up Welcome',
  });
}

export async function sendDonationThankYouEmail(data: {
  email: string;
  name?: string;
  amount: number;
  paymentRef?: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateDonationThankYouHtml({
    recipientName: data.name || data.email.split('@')[0],
    amountFormatted: data.amount.toLocaleString(),
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: "You keep the drum beating",
    html,
    templateId: 'donation-thank-you',
    templateName: 'Donation: Keep Drum Beating',
    kind: 'thank_you',
    adminName: 'Automated · Support Page',
  });
}

export async function sendTokenPurchaseReceiptEmail(data: {
  email: string;
  name?: string;
  tokenCount: number;
  amount: number;
  paymentRef?: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateTokenReceiptHtml({
    recipientName: data.name || data.email.split('@')[0],
    tokenCount: data.tokenCount,
    totalTokens: data.tokenCount + 1,
    priceFormatted: data.amount.toLocaleString(),
    receiptNumber: data.paymentRef,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: `${data.tokenCount + 1} tokens, loaded (one's on us)`,
    html,
    templateId: 'token-receipt',
    templateName: 'Receipt: Tokens Loaded',
    kind: 'receipt',
    adminName: 'Automated · Token Purchase',
  });
}

export async function sendStoryRequestConfirmationEmail(data: {
  email: string;
  name?: string;
  requestText: string;
  category?: string;
  requestId?: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateStoryInTheDrumHtml({
    recipientName: data.name || data.email.split('@')[0],
    requestText: data.requestText,
    category: data.category || 'Places',
    requestId: data.requestId || 'R-1184',
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: "Got it. Your story is in the drum.",
    html,
    templateId: 'story-in-the-drum',
    templateName: 'Story Request: In The Drum',
    kind: 'request',
    adminName: 'Automated · Story Request',
  });
}

export async function sendStoryPublishedEmail(data: {
  email: string;
  name?: string;
  storyTitle: string;
  storyLocation?: string;
  storyEra?: string;
  storyDuration?: string;
  storyChapters?: string;
  storyImageUrl?: string;
  storySlug?: string;
  requestId?: string;
  voterCount?: number;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateYouAskedWeDrummedItUpHtml({
    recipientName: data.name || data.email.split('@')[0],
    storyTitle: data.storyTitle,
    storyLocation: data.storyLocation,
    storyEra: data.storyEra,
    storyDuration: data.storyDuration,
    storyChapters: data.storyChapters,
    storyImageUrl: data.storyImageUrl,
    storySlug: data.storySlug,
    requestId: data.requestId,
    voterCount: data.voterCount,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: "You asked. We drummed it up.",
    html,
    templateId: 'you-asked-drummed-it-up',
    templateName: 'Story Published: We Drummed It Up',
    kind: 'community',
    adminName: 'Automated · Request Published',
  });
}

export async function sendStoryLaunchNewsletterToSubscribers(data: {
  subscribers: string[];
  storyTitle: string;
  storySubtitle?: string;
  storyDuration?: string;
  storyChapters?: string;
  storySlug: string;
  storyImageUrl?: string;
  drumQuote?: string;
}): Promise<{ success: boolean; sentCount: number; error?: string }> {
  if (!data.subscribers || data.subscribers.length === 0) {
    return { success: true, sentCount: 0 };
  }

  const html = generateMajorStoryLaunchHtml({
    storyTitle: data.storyTitle,
    storySubtitle: data.storySubtitle,
    storyDuration: data.storyDuration,
    storyChapters: data.storyChapters,
    storySlug: data.storySlug,
    storyImageUrl: data.storyImageUrl,
    drumQuote: data.drumQuote,
  });

  const BATCH_SIZE = 50;
  let sentCount = 0;
  for (let i = 0; i < data.subscribers.length; i += BATCH_SIZE) {
    const batch = data.subscribers.slice(i, i + BATCH_SIZE);
    const res = await sendEmailWithResend({
      to: batch,
      subject: `Drum roll, please: ${data.storyTitle} is live`,
      html,
      templateId: 'major-story-launch-festac',
      templateName: 'Launch: Drum Roll (Major Story Drop)',
      kind: 'newsletter',
    });
    if (res.success) {
      sentCount += batch.length;
    }
  }

  return { success: true, sentCount };
}

export async function sendReferralInviteEmail(data: {
  email: string;
  name?: string;
  referralCode: string;
  friendsCount?: number;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateBringAFriendHtml({
    recipientName: data.name || data.email.split('@')[0],
    referralCode: data.referralCode,
    friendsCount: data.friendsCount,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: "Bring a friend, get a token",
    html,
    templateId: 'bring-a-friend-token',
    templateName: 'Referral: Bring a Friend, Get Token',
    kind: 'referral',
    adminName: 'Automated · Referral Invite',
  });
}

export async function sendReferralRewardEmail(data: {
  referrerEmail: string;
  referrerName?: string;
  referredEmail: string;
  tokensAwarded?: number;
  totalTokens?: number;
  referralCode?: string;
}): Promise<{ success: boolean; error?: string }> {
  const name = data.referrerName || data.referrerEmail.split('@')[0];
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://thetowncrier.fyi';
  const unsubUrl = `${origin}/unsubscribe?email=${encodeURIComponent(data.referrerEmail)}`;
  const awarded = data.tokensAwarded ?? 1;
  const total = data.totalTokens ?? 3;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>+${awarded} Token Earned: A friend just joined Towncrier!</title>
  ${FONT_HEAD}
</head>
<body style="margin: 0; padding: 28px 12px; background-color: #0b0f17; font-family: ${SANS}; color: #f1f5f9;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 540px; background-color: #11141d; border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; overflow: hidden; box-shadow: 0 16px 48px rgba(0,0,0,0.4);" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="padding: 32px 28px; background: radial-gradient(circle at top right, rgba(99,102,241,0.2), transparent 60%);">
              <div style="font-size: 18px; font-weight: 800; color: #ffffff; margin-bottom: 24px;">
                <span style="display: inline-block; vertical-align: middle; margin-right: 8px;">
                  ${renderRippleMark('#6366f1', '#a5b4fc', 24)}
                </span>
                towncrier
              </div>
              <div style="display: inline-block; padding: 4px 12px; background: rgba(99,102,241,0.18); border: 1px solid rgba(99,102,241,0.3); border-radius: 999px; font-family: ${MONO}; font-size: 11px; font-weight: 700; color: #a5b4fc; text-transform: uppercase; margin-bottom: 16px;">
                ✦ Referral Reward Unlocked
              </div>
              <h1 style="font-size: 32px; line-height: 1.1; font-weight: 900; color: #ffffff; margin: 0 0 12px 0; letter-spacing: -0.03em;">
                Your friend is in.<br><span style="color: #818cf8;">Your token is loaded.</span>
              </h1>
              <p style="font-size: 14.5px; line-height: 1.6; color: #94a3b8; margin: 0 0 24px 0;">
                Hi ${name}, a new reader just joined Towncrier using your referral code <code style="font-family: ${MONO}; color: #c7d2fe; background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 6px;">${data.referralCode || 'YOURS'}</code>. As promised, we've loaded <strong>+${awarded} story token</strong> into your account!
              </p>

              <!-- Wallet Balance Pill -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 18px 20px;">
                    <div style="font-size: 12px; font-family: ${MONO}; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">
                      Updated Token Balance
                    </div>
                    <div style="font-size: 28px; font-weight: 900; color: #ffffff;">
                      ${total} <span style="font-size: 16px; font-weight: 600; color: #94a3b8;">tokens available</span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Action CTA -->
              <a href="${origin}/studio" style="display: block; text-align: center; background-color: #6366f1; color: #ffffff; text-decoration: none; padding: 15px 28px; border-radius: 999px; font-size: 14px; font-weight: 700; box-shadow: 0 4px 16px rgba(99,102,241,0.35);">
                Open AI Studio & Create a Story →
              </a>

              <!-- Unsubscribe & Footer -->
              <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 11px; line-height: 1.6; color: #64748b;">
                You're receiving this because a reader joined via your Towncrier invite link.<br>
                <a href="${origin}" style="color: #94a3b8; text-decoration: underline;">Visit website</a> · <a href="${unsubUrl}" style="color: #94a3b8; text-decoration: underline;">Unsubscribe</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return sendEmailWithResend({
    to: [data.referrerEmail],
    subject: `+${awarded} Token Earned: A friend just joined Towncrier!`,
    html,
    templateId: 'referral-reward',
    templateName: 'Referral: Token Reward Earned',
    kind: 'referral',
    adminName: 'Automated · Referral Reward',
  });
}

export async function sendDirectSupportReplyEmail(data: {
  email: string;
  name?: string;
  senderName?: string;
  subject?: string;
  replyContent?: string;
  originalMessage?: string;
  originalDate?: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateAdminReplyHtml({
    recipientName: data.name || data.email.split('@')[0],
    senderName: data.senderName,
    subject: data.subject,
    replyContent: data.replyContent,
    originalMessage: data.originalMessage,
    originalDate: data.originalDate,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: data.subject?.startsWith('Re:') ? data.subject : `Re: ${data.subject || 'Your message to Towncrier'}`,
    html,
  });
}

export async function sendAiStudioStoryReadyEmail(data: {
  email: string;
  name?: string;
  storyPrompt: string;
  storyTitle: string;
  storySlug?: string;
  chapters?: string[];
  tokensLeft?: number;
  storyImageUrl?: string;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateAiStudioStoryReadyHtml({
    recipientName: data.name || data.email.split('@')[0],
    recipientEmail: data.email,
    storyPrompt: data.storyPrompt,
    storyTitle: data.storyTitle,
    storySlug: data.storySlug,
    chapters: data.chapters,
    tokensLeft: data.tokensLeft,
    storyImageUrl: data.storyImageUrl,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: 'Your story is ready. Hot off the drum.',
    html,
    templateId: 'ai-studio-story-ready',
    templateName: 'AI Studio: Your Story Is Ready',
    kind: 'studio',
    adminName: 'Automated · Story Generated',
  });
}

export async function sendReadingReminderEmail(data: {
  email: string;
  name?: string;
  storyTitle?: string;
  storyEra?: string;
  storyRegion?: string;
  storyImageUrl?: string;
  storySlug?: string;
  unfinishedNote?: string;
}): Promise<{ success: boolean; error?: string }> {
  const name = data.name || data.email.split('@')[0];
  const html = generateYouMissedABeatHtml({
    recipientName: name,
    storyTitle: data.storyTitle,
    storyEra: data.storyEra,
    storyRegion: data.storyRegion,
    storyImageUrl: data.storyImageUrl,
    storySlug: data.storySlug,
    unfinishedNote: data.unfinishedNote,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: `You missed a beat, ${name}`,
    html,
  });
}

export async function sendMajorStoryLaunchEmail(data: {
  email: string;
  name?: string;
  storyTitle?: string;
  storySubtitle?: string;
  storyDuration?: string;
  storyChapters?: string;
  storySlug?: string;
  storyImageUrl?: string;
  drumQuote?: string;
}): Promise<{ success: boolean; error?: string }> {
  const title = data.storyTitle || "FESTAC '77";
  const html = generateMajorStoryLaunchHtml({
    recipientName: data.name || data.email.split('@')[0],
    storyTitle: title,
    storySubtitle: data.storySubtitle,
    storyDuration: data.storyDuration,
    storyChapters: data.storyChapters,
    storySlug: data.storySlug,
    storyImageUrl: data.storyImageUrl,
    drumQuote: data.drumQuote,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: `Drum roll, please: ${title} is live`,
    html,
  });
}

export async function sendWeirdShelfEmail(data: {
  email: string;
  name?: string;
  countInShelf?: number;
}): Promise<{ success: boolean; error?: string }> {
  const html = generateTheWeirdShelfHtml({
    recipientName: data.name || data.email.split('@')[0],
    countInShelf: data.countInShelf,
  });
  return sendEmailWithResend({
    to: [data.email],
    subject: 'Four stories that sound fake (they’re not)',
    html,
  });
}

function sanitizeSenderFrom(raw?: string): string {
  const verifiedDomain = 'thetowncrier.fyi';
  if (!raw || !raw.trim()) return `Towncrier Editorial <dispatch@${verifiedDomain}>`;
  let s = raw.trim();
  // Automatically rewrite unverified domains (e.g. towncrier.ng, resend.dev) to the verified domain
  s = s.replace(/@towncrier\.ng/gi, `@${verifiedDomain}`).replace(/@resend\.dev/gi, `@${verifiedDomain}`);
  if (!s.includes(`@${verifiedDomain}`)) {
    return `Towncrier Editorial <dispatch@${verifiedDomain}>`;
  }
  return s;
}

export async function sendEmailWithResend(payload: EmailPayload): Promise<{ success: boolean; id?: string; error?: string }> {
  const defaultFrom = (import.meta as any).env?.VITE_RESEND_FROM_EMAIL || 'Towncrier Editorial <dispatch@thetowncrier.fyi>';
  const from = sanitizeSenderFrom(payload.from || defaultFrom);

  const toList = Array.isArray(payload.to) ? payload.to : [payload.to];
  const replyTo =
    payload.replyTo || (import.meta as any).env?.VITE_RESEND_REPLY_TO || 'inbox@thetowncrier.fyi';

  try {
    const res = await fetch(apiUrl('/api/emails/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: toList,
        subject: payload.subject,
        html: payload.html,
        reply_to: replyTo,
        attachments: payload.attachments && payload.attachments.length > 0 ? payload.attachments : undefined,
      }),
    });

    const json = await res.json().catch(() => null);

    if (res.ok && json?.id) {
      try {
        const preview = cleanEmailSnippet(payload.text || payload.html || '', 3000);
        recordOutboxEmail({
          recipient_email: toList.join(', '),
          admin_name: payload.adminName || 'Towncrier Editorial',
          subject: payload.subject,
          template_id: payload.templateId || 'custom',
          template_name: payload.templateName || payload.templateId || 'Dispatch',
          category: payload.kind || 'dispatch',
          body_preview: preview,
          status: 'delivered',
          resend_id: json.id,
        }).catch((err) => console.warn('Outbox log warning:', err));
      } catch {}
      return { success: true, id: json.id };
    }

    const failureReason = json?.message || json?.error?.message || `Failed to send email (${res.status})`;
    recordOutboxEmail({
      recipient_email: toList.join(', '),
      admin_name: payload.adminName || 'Towncrier Editorial',
      subject: payload.subject,
      template_id: payload.templateId || 'custom',
      template_name: payload.templateName || payload.templateId || 'Dispatch',
      category: payload.kind || 'dispatch',
      body_preview: `[Failed: ${failureReason}] ${cleanEmailSnippet(payload.text || payload.html || '', 1000)}`,
      status: 'failed',
    }).catch(() => {});

    return {
      success: false,
      error: failureReason,
    };
  } catch (err: any) {
    const networkErr = err?.message || 'Network error sending email via Resend.';
    recordOutboxEmail({
      recipient_email: toList.join(', '),
      admin_name: payload.adminName || 'Towncrier Editorial',
      subject: payload.subject,
      template_id: payload.templateId || 'custom',
      template_name: payload.templateName || payload.templateId || 'Dispatch',
      category: payload.kind || 'dispatch',
      body_preview: `[Network Error: ${networkErr}] ${cleanEmailSnippet(payload.text || payload.html || '', 1000)}`,
      status: 'failed',
    }).catch(() => {});

    return {
      success: false,
      error: networkErr,
    };
  }
}

// -------------------------------------------------------------
// ADMIN INVITE EMAIL
// Sent automatically when a new admin account is created.
// Contains login credentials and a direct link to the dashboard.
// -------------------------------------------------------------
function generateAdminInviteHtml(data: {
  name: string;
  email: string;
  password: string;
  dashboardUrl: string;
}): string {
  const name = data.name || (data.email ? data.email.split('@')[0] : 'Admin');
  const loginEmail = data.email || 'admin@thetowncrier.fyi';
  const loginPassword = data.password || '••••••••';
  const dashboardUrl = data.dashboardUrl || 'https://thetowncrier.fyi/admin/login';
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You're Invited to Towncrier Admin</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: 100% !important; background-color: #0F131C; }
    body, table, td, p, h1, h2, h3, div, span, a {
      max-width: 100% !important;
      word-break: break-word !important;
      overflow-wrap: break-word !important;
    }
    img { max-width: 100% !important; height: auto !important; display: block; }
    @media only screen and (max-width: 600px) {
      .email-card { width: 100% !important; border-radius: 14px !important; }
      .pad-box { padding: 20px 16px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #0F131C; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #FFFFFF;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0F131C; padding: 24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" class="email-card" style="max-width: 560px; width: 100%; background-color: #161B26; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.8);">

          <!-- Brand Header -->
          <tr>
            <td class="pad-box" style="padding: 28px 28px 16px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right: 10px; vertical-align: middle;">
                          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="20" cy="20" r="6.5" fill="#2F68FE" />
                            <circle cx="20" cy="20" r="12" stroke="#2F68FE" stroke-width="3.2" />
                            <path d="M20 2.5 A17.5 17.5 0 1 1 7.6 7.6" stroke="#9DB4F0" stroke-width="3.2" stroke-linecap="round" opacity="0.7" />
                          </svg>
                        </td>
                        <td style="vertical-align: middle;">
                          <span style="font-family: 'Times New Roman', Georgia, serif; font-size: 19px; font-weight: 800; letter-spacing: -0.02em; color: #FFFFFF;">
                            TOWNCRIER
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align: middle;">
                    <span style="display: inline-block; padding: 4px 10px; background: rgba(47, 104, 254, 0.15); border: 1px solid rgba(47, 104, 254, 0.3); border-radius: 999px; font-size: 10px; color: #9DB4F0; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">
                      🛡 ADMIN INVITE
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td class="pad-box" style="padding: 0 28px 16px;">
              <h1 style="margin: 0; font-size: 26px; line-height: 1.25; font-weight: 800; color: #FFFFFF; letter-spacing: -0.03em;">
                Welcome to the Towncrier<br />Curator Console ✦
              </h1>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td class="pad-box" style="padding: 0 28px 24px; font-size: 15px; line-height: 1.65; color: #C8C7D0;">
              <p style="margin-top: 0; color: #9DB4F0; font-size: 14px; font-weight: 600;">Hey ${name} 👋</p>
              <p style="color: #E2E1E8;">
                You've been invited as an <strong>Admin</strong> on the Towncrier platform. You now have full access to the Curator Console where you can manage subscribers, review story requests, oversee donations, send email dispatches, and publish stories.
              </p>
            </td>
          </tr>

          <!-- Credentials Card -->
          <tr>
            <td class="pad-box" style="padding: 0 28px 24px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: rgba(47, 104, 254, 0.08); border: 1px solid rgba(47, 104, 254, 0.2); border-radius: 16px; overflow: hidden;">
                <tr>
                  <td style="padding: 20px 24px;">
                    <p style="margin: 0 0 12px; font-size: 11px; font-weight: 700; color: #9DB4F0; text-transform: uppercase; letter-spacing: 0.08em;">
                      Your Login Credentials
                    </p>
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding: 6px 0; font-size: 13px; color: #8A8894; width: 80px;">Email</td>
                        <td style="padding: 6px 0; font-size: 14px; color: #FFFFFF; font-weight: 600; font-family: 'Courier New', monospace;">${loginEmail}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; font-size: 13px; color: #8A8894; width: 80px;">Password</td>
                        <td style="padding: 6px 0; font-size: 14px; color: #FFFFFF; font-weight: 600; font-family: 'Courier New', monospace;">${loginPassword}</td>
                      </tr>
                    </table>
                    <p style="margin: 14px 0 0; font-size: 11px; color: #52515C; line-height: 1.5;">
                      ⚠️ For security, please change your password after your first login. Keep these credentials confidential.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td class="pad-box" style="padding: 0 28px 32px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left">
                    <a href="${dashboardUrl}" style="background-color: #2F68FE; color: #FFFFFF; font-size: 14px; font-weight: 700; text-decoration: none; padding: 13px 28px; border-radius: 999px; display: inline-block; letter-spacing: -0.01em; box-shadow: 0 4px 16px rgba(47, 104, 254, 0.35);">
                      Open Admin Dashboard →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="pad-box" style="padding: 24px 28px; background-color: #0B0E14; border-top: 1px solid rgba(255,255,255,0.06); font-size: 12px; color: #666570;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding-bottom: 14px;">
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right: 8px; vertical-align: middle;">
                          <svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14 8C14 6 18.5 4 24 4C29.5 4 34 6 34 8V40C34 42 29.5 44 24 44C18.5 44 14 42 14 40V8Z" fill="#1F3C88" fill-opacity="0.4" stroke="#2F68FE" stroke-width="2.5"/>
                            <ellipse cx="24" cy="8" rx="10" ry="4" stroke="#9DB4F0" stroke-width="2"/>
                            <path d="M14 24C14 26 18.5 28 24 28C29.5 28 34 26 34 24" stroke="#2F68FE" stroke-width="2" stroke-linecap="round"/>
                          </svg>
                        </td>
                        <td style="vertical-align: middle;">
                          <span style="display: inline-block; padding: 4px 12px; background: rgba(47, 104, 254, 0.12); border: 1px solid rgba(47, 104, 254, 0.25); border-radius: 999px; font-size: 10px; font-weight: 700; color: #9DB4F0; letter-spacing: 0.06em; text-transform: uppercase;">
                            DISPATCHED WITH GANGAN · TOWNCRIER
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="font-size: 12px; color: #8A8894; text-align: center;">
                    Towncrier · Stories that echo across generations.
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
</html>
`;
}

export async function sendAdminInviteEmail(data: {
  name: string;
  email: string;
  password: string;
}): Promise<{ success: boolean; error?: string }> {
  const dashboardUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/admin/login`
    : 'https://towncrier.ng/admin/login';

  const html = generateAdminInviteHtml({
    name: data.name,
    email: data.email,
    password: data.password,
    dashboardUrl,
  });

  return sendEmailWithResend({
    to: [data.email],
    subject: `You've been invited to the Towncrier Admin Console`,
    html,
    templateId: 'admin-invite',
    templateName: 'Admin: Console Invite',
    kind: 'dispatch',
    adminName: 'Automated · Admin Invite',
  });
}

// =============================================================
// BILLING, REFUND & SUBSCRIPTION CANCELLATION RECEIPT EMAIL
// Clean, minimal receipt design matching generateTokenReceiptHtml
// =============================================================
export interface BillingActionEmailData {
  type: 'refund_request' | 'refund_donation' | 'cancel_subscription' | 'refund_tokens';
  email: string;
  name?: string;
  amount: number;
  paymentRef?: string;
  topic?: string;
  tokensDeducted?: number;
  remainingTokens?: number;
  reason?: string;
}

export function generateBillingActionEmailHtml(data: BillingActionEmailData): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://thetowncrier.fyi';
  const amountFormatted = Number(data.amount || 0).toLocaleString();
  const refNo = data.paymentRef || `TC-${Date.now().toString().slice(-6)}`;
  const dateStr = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const isCancel = data.type === 'cancel_subscription';
  const heroTitle = isCancel ? 'Subscription cancelled.' : `₦${amountFormatted}, refunded.`;

  const subCopy =
    data.type === 'refund_request'
      ? `Your research fee${data.topic ? ` for "${data.topic}"` : ''} has been refunded to your original payment method.`
      : data.type === 'refund_tokens'
      ? `Your story token refund has been processed and returns to your original payment method.`
      : data.type === 'refund_donation'
      ? `Your patron contribution refund has been initiated to your original payment method.`
      : `Your recurring monthly patron contribution (₦${amountFormatted}/mo) has been stopped. You will not be billed again.`;

  const itemLabel =
    data.type === 'refund_request'
      ? `Story request${data.topic ? ` · ${data.topic}` : ''}`
      : data.type === 'refund_tokens'
      ? `Story token pack × ${data.tokensDeducted ?? 1}`
      : data.type === 'refund_donation'
      ? 'Patron contribution'
      : 'Monthly patronage plan';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${heroTitle}</title>
  ${FONT_HEAD}
</head>
<body style="margin:0; padding:32px 16px; background-color:#EBECEF; font-family:${SANS}; color:#0F131C; -webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:520px; background-color:#FFFFFF; border-radius:24px; overflow:hidden; box-shadow:0 12px 36px rgba(0,0,0,0.06); padding:32px 28px;" cellpadding="0" cellspacing="0" border="0">
          
          <!-- Header: Brand & Receipt Ref -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <span style="font-family:${SANS}; font-size:18px; font-weight:800; color:#0F131C; letter-spacing:-0.03em;">towncrier</span>
                  </td>
                  <td align="right">
                    <span style="font-family:${MONO}; font-size:11px; color:#667085;">
                      Receipt #${refNo}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Headline & Short Summary -->
          <tr>
            <td style="padding-top:28px;">
              <h1 style="font-family:${SANS}; font-size:38px; line-height:0.96; font-weight:900; color:#0F131C; margin:0; letter-spacing:-0.035em;">
                ${heroTitle}
              </h1>
              <p style="font-size:13.5px; line-height:1.55; color:#667085; margin:10px 0 24px 0;">
                ${subCopy}
              </p>
            </td>
          </tr>

          <!-- Minimal Receipt Box -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1.5px solid #0F131C; border-radius:18px; padding:20px; background:#FFFFFF;">
                <tr>
                  <td style="font-family:${MONO}; font-size:10px; color:#667085;">
                    ${dateStr}
                  </td>
                  <td align="right" style="font-family:${MONO}; font-size:10px; font-weight:700; color:#1F3C88; text-transform:uppercase;">
                    ${isCancel ? 'Cancelled' : 'Refunded'}
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:14px; border-top:1px solid #EBECEF; margin-top:10px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:12.5px; line-height:2.0; color:#0F131C;">
                      <tr>
                        <td style="padding-right:12px;">${itemLabel}</td>
                        <td align="right" style="font-family:${MONO}; font-weight:600; white-space:nowrap;">₦${amountFormatted}</td>
                      </tr>
                      ${
                        data.type === 'refund_tokens' && typeof data.remainingTokens === 'number'
                          ? `<tr>
                              <td style="color:#667085;">Remaining token balance</td>
                              <td align="right" style="font-family:${MONO}; font-weight:600; color:#1F3C88;">${data.remainingTokens}</td>
                            </tr>`
                          : ''
                      }
                      ${
                        data.reason
                          ? `<tr>
                              <td style="color:#667085;">Note</td>
                              <td align="right" style="color:#0F131C;">${data.reason}</td>
                            </tr>`
                          : ''
                      }
                    </table>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:16px; border-top:1px solid #EBECEF;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="font-size:11px; font-weight:700; text-transform:uppercase; color:#667085;">
                          ${isCancel ? 'Monthly billing stopped' : 'Total refunded'}
                        </td>
                        <td align="right" style="font-family:${SANS}; font-size:26px; font-weight:900; color:#0F131C; letter-spacing:-0.03em;">
                          ₦${amountFormatted}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${
            !isCancel
              ? `<tr>
                  <td style="padding-top:16px;">
                    <p style="font-size:11.5px; line-height:1.5; color:#667085; margin:0;">
                      Bank settlement typically takes 3–5 business days.
                    </p>
                  </td>
                </tr>`
              : ''
          }

          <!-- Footer -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px; padding-top:18px; border-top:1px solid #EBECEF;">
                <tr>
                  <td>
                    <span style="font-size:12px; font-weight:800; color:#0F131C;">Stories that echo.</span>
                  </td>
                  <td align="right" style="font-size:11px; color:#667085;">
                    <a href="${origin}" style="color:#667085; text-decoration:none; font-weight:700;">Visit website →</a>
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

export async function sendBillingActionEmail(
  data: BillingActionEmailData
): Promise<{ success: boolean; error?: string }> {
  const html = generateBillingActionEmailHtml(data);
  const amountFormatted = Number(data.amount || 0).toLocaleString();

  const subject =
    data.type === 'cancel_subscription'
      ? `Subscription Cancelled: Your Monthly Towncrier Patronage`
      : data.type === 'refund_request'
      ? `Refund Receipt (₦${amountFormatted}): Your Story Request`
      : data.type === 'refund_tokens'
      ? `Refund Receipt (₦${amountFormatted}): Towncrier Story Tokens`
      : `Refund Receipt (₦${amountFormatted}): Your Towncrier Contribution`;

  const templateName =
    data.type === 'cancel_subscription'
      ? 'Billing: Subscription Cancelled'
      : data.type === 'refund_request'
      ? 'Billing: Story Request Refund'
      : data.type === 'refund_tokens'
      ? 'Billing: Token Refund'
      : 'Billing: Support Refund';

  const adminActionTag =
    data.type === 'cancel_subscription'
      ? 'Automated · Sub Cancelled'
      : data.type === 'refund_request'
      ? 'Automated · Request Refund'
      : data.type === 'refund_tokens'
      ? 'Automated · Token Refund'
      : 'Automated · Support Refund';

  return sendEmailWithResend({
    to: [data.email],
    subject,
    html,
    templateId: `billing-${data.type}`,
    templateName,
    kind: 'receipt',
    adminName: adminActionTag,
  });
}
