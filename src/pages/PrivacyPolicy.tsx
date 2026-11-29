import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SEOHead } from '../components/SEOHead';
import { LockIcon, EyeOffIcon, MailIcon, ArrowUpRightIcon } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: EyeOffIcon,
    title: 'Zero ad tracking',
    body: 'We never use third-party advertising trackers or behavioral profiling.',
  },
  {
    icon: LockIcon,
    title: 'Never sold',
    body: 'Your email and story history stay strictly within Towncrier.',
  },
  {
    icon: MailIcon,
    title: 'Full control',
    body: 'Unsubscribe in one click or request complete account deletion anytime.',
  },
];

const SECTIONS = [
  {
    num: '01',
    title: 'What we collect',
    body: 'When you create an account or support our work, we collect your name, email address, and your saved story drafts. Payment card details are processed through encrypted checkout and never touch our servers.',
  },
  {
    num: '02',
    title: 'How we use your data',
    body: 'We use your information only to sync your story library across devices, deliver monthly story drops you opted into, and send receipts for your contributions.',
  },
  {
    num: '03',
    title: 'Cookies & local storage',
    body: 'We use minimal browser storage to keep you signed in, remember your audio volume preference, and store your token balance. Nothing follows you across the web.',
  },
  {
    num: '04',
    title: 'Your rights',
    body: 'Under the Nigeria Data Protection Act (NDPA) and GDPR, you can request a copy of your data, update your details, or ask us to permanently erase your account at any time.',
  },
];

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen w-full bg-ink text-bone selection:bg-crier selection:text-white">
      <SEOHead
        title="Privacy Policy · Towncrier"
        description="How Towncrier protects your personal data with zero ad tracking and complete transparency."
      />
      <SiteHeader />
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28">
        <div className="mx-auto max-w-[1440px] rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-14 sm:px-8 sm:py-20 md:px-16 md:py-28 text-ink">
          {/* Breathable Hero Header */}
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-stone">
              Privacy Policy · Updated Oct 2026
            </p>
            <h1 className="mt-4 font-tight text-4xl sm:text-6xl md:text-7xl font-bold leading-[0.96] tracking-[-0.04em]">
              History is public.
              <br />
              <span className="font-serif font-normal italic text-crier">Your data isn’t.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-stone leading-relaxed">
              We collect only what is needed to save your stories and send dispatches you asked for.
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
              <p className="font-tight text-xl font-bold">Need your data exported or deleted?</p>
              <p className="mt-1 text-xs sm:text-sm text-canvas/65">
                Write to our privacy desk and we will handle it within 48 hours.
              </p>
            </div>
            <a
              href="mailto:inbox@thetowncrier.fyi"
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
