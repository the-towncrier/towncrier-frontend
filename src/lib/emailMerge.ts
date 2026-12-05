/**
 * Per-reader values in admin emails. One HTML goes to many readers, so templates write these
 * placeholders and the server fills them for each reader, escaped (`personalize` in the backend's
 * messaging services). Values that only readers with an account have sit inside `optional(...)`
 * blocks, which the server drops for readers without that value, so nobody gets a made-up one.
 */
export const MERGE_TAGS = {
  name: '{{recipient_name}}',
  email: '{{recipient_email}}',
  unsubscribeUrl: '{{unsubscribe_url}}',
  referralCode: '{{referral_code}}',
  referralUrl: '{{referral_url}}',
  friendsCount: '{{friends_count}}',
  tokensLeft: '{{tokens_left}}',
} as const;

export type MergeTag = 'recipient_name' | 'recipient_email' | 'unsubscribe_url' | 'referral_code' | 'referral_url' | 'friends_count' | 'tokens_left';

/** Wraps HTML that only makes sense when the reader has `tag` (for example a referral code). */
export function optional(tag: MergeTag, html: string): string {
  return `<!--tc:if ${tag}-->${html}<!--tc:endif ${tag}-->`;
}

const OPTIONAL_BLOCK = /<!--tc:if (\w+)-->([\s\S]*?)<!--tc:endif \1-->/g;

/** The browser copy of the server's `personalize`, for the composer preview. Values must already be escaped. */
export function fillMergeTags(html: string, values: Partial<Record<MergeTag, string | null | undefined>>): string {
  return html
    .replace(OPTIONAL_BLOCK, (_, tag: MergeTag, inner: string) => (values[tag] ? inner : ''))
    .replace(/\{\{(\w+)\}\}/g, (match, tag: MergeTag) => (tag in values ? values[tag] || '' : match));
}
