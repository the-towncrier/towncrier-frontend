import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SEOHead } from '../components/SEOHead';
import { BookOpenIcon, ShieldAlertIcon, SparklesIcon, ArrowUpRightIcon } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: BookOpenIcon,
    title: 'Real history only',
    body: 'Stories are built for cultural education, archival discovery, and human truth.',
  },
  {
    icon: SparklesIcon,
    title: 'Clear labelling',
    body: 'Illustrative reconstructions and AI-assisted chapters are always labelled.',
  },
  {
    icon: ShieldAlertIcon,
    title: 'Respect the archive',
    body: 'No automated scraping, hate speech, or abuse of studio tools.',
  },
];

const SECTIONS = [
  {
    num: '01',
    title: 'Using Gangan Studio',
    body: 'You may use our studio to research and craft real historical stories. Using the platform to generate hate speech, defamation, or political disinformation will result in immediate account removal.',
  },
  {
    num: '02',
    title: 'Ownership & archives',
    body: 'Archival photographs belong to their respective public-domain collections. The Towncrier brand, Gangan mascot, soundscapes, and story layouts are protected intellectual property of Towncrier.',
  },
  {
    num: '03',
    title: 'Story tokens & gifts',
    body: 'Tokens are digital credits used to create and unlock community stories on Towncrier and carry no cash surrender value outside the platform. Unused token packs are covered by our Refund Policy.',
  },
  {
    num: '04',
    title: 'Historical context',
    body: 'While we cross-check curated stories against primary sources, all stories are provided for educational exploration. These terms are governed by the laws of the Federal Republic of Nigeria.',
  },
];

export function TermsOfService() {
  return (
    <div className="min-h-screen w-full bg-ink text-bone selection:bg-crier selection:text-white">
      <SEOHead
        title="Terms of Service · Towncrier"
        description="Community guidelines and terms for exploring and creating stories on Towncrier."
      />
      <SiteHeader />
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28">
        <div className="mx-auto max-w-[1440px] rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-14 sm:px-8 sm:py-20 md:px-16 md:py-28 text-ink">
          {/* Breathable Hero Header */}
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-stone">
              Terms of Service · Updated Oct 2026
            </p>
            <h1 className="mt-4 font-tight text-4xl sm:text-6xl md:text-7xl font-bold leading-[0.96] tracking-[-0.04em]">
              The rules of the
              <br />
              <span className="font-serif font-normal italic text-crier">square.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-stone leading-relaxed">
              Plain-English guidelines for reading, funding, and creating stories on Towncrier.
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
              <p className="font-tight text-xl font-bold">Questions about licensing or rights?</p>
              <p className="mt-1 text-xs sm:text-sm text-canvas/65">
                Reach out to our editorial desk anytime.
              </p>
            </div>
            <a
              href="mailto:dispatch@thetowncrier.fyi"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-crier px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-crierdeep"
            >
              <span>dispatch@thetowncrier.fyi</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
