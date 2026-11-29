import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SEOHead } from '../components/SEOHead';
import { CheckCircle2Icon, RefreshCwIcon, HeartHandshakeIcon, ArrowUpRightIcon } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: CheckCircle2Icon,
    title: 'Zero cancel fees',
    body: 'Cancel monthly support anytime with one click or a quick email.',
  },
  {
    icon: RefreshCwIcon,
    title: '14-day token refunds',
    body: 'Unused story token packs are eligible for a full refund within 14 days.',
  },
  {
    icon: HeartHandshakeIcon,
    title: 'Mistake protection',
    body: 'Accidental or duplicate charges are refunded in full within 7 days.',
  },
];

const SECTIONS = [
  {
    num: '01',
    title: 'One-time & monthly support',
    body: 'Reader contributions fund archival research and soundscapes. If you made a duplicate payment in error or forgot to cancel before a monthly renewal charged, email us within 7 days for a full refund.',
  },
  {
    num: '02',
    title: 'Story token packs',
    body: 'If you bought a token pack and have not spent any tokens, you can request a 100% refund within 14 days. If a technical error deducts a token without generating your story, we restore it immediately.',
  },
  {
    num: '03',
    title: 'How to cancel monthly gifts',
    body: 'Click "Manage Subscription" inside your monthly receipt for instant cancellation, or email inbox@thetowncrier.fyi with the subject "Cancel Monthly Support" and we will stop renewals within 24 hours.',
  },
  {
    num: '04',
    title: 'Refund timeline',
    body: 'Approved refunds are sent back to your original payment method immediately. Local bank cards typically reflect within 2–5 business days; international cards take 5–10 business days.',
  },
];

export function RefundPolicy() {
  return (
    <div className="min-h-screen w-full bg-ink text-bone selection:bg-crier selection:text-white">
      <SEOHead
        title="Refund Policy · Towncrier"
        description="Straightforward refund and cancellation terms for Towncrier supporters and storytellers."
      />
      <SiteHeader />
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28">
        <div className="mx-auto max-w-[1440px] rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-14 sm:px-8 sm:py-20 md:px-16 md:py-28 text-ink">
          {/* Breathable Hero Header */}
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-stone">
              Refund Policy · Updated Oct 2026
            </p>
            <h1 className="mt-4 font-tight text-4xl sm:text-6xl md:text-7xl font-bold leading-[0.96] tracking-[-0.04em]">
              Fair billing.
              <br />
              <span className="font-serif font-normal italic text-crier">No traps.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-stone leading-relaxed">
              Clear, human terms for donations, monthly gifts, and story tokens.
            </p>
          </div>

          {/* 3-Card Highlights Row */}
          <div className="mt-12 sm:mt-16 grid gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="rounded-[24px] bg-white p-6 sm:p-7 border border-hair/70"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-crierlight text-crier">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-tight text-xl font-bold tracking-tight text-ink">
                    {h.title}
                  </h2>
                  <p className="mt-2 text-sm text-stone leading-relaxed">{h.body}</p>
                </div>
              );
            })}
          </div>

          {/* 2x2 Breathable Bento Grid */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {SECTIONS.map((s) => (
              <div
                key={s.num}
                className="flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-10 border border-hair/70"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-crier font-semibold">
                  {s.num}
                </span>
                <div className="mt-8">
                  <h3 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-stone leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Clean Contact Strip */}
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[28px] bg-ink px-7 py-7 sm:px-10 sm:py-8 text-canvas">
            <div>
              <p className="font-tight text-xl font-bold">Need a refund or want to cancel a monthly gift?</p>
              <p className="mt-1 text-xs sm:text-sm text-canvas/65">
                Include your receipt email or payment reference and we will sort it out within 24 hours.
              </p>
            </div>
            <a
              href="mailto:inbox@thetowncrier.fyi?subject=Refund%20or%20Cancellation%20Request"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-crier px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-crierdeep"
            >
              <span>inbox@thetowncrier.fyi</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
