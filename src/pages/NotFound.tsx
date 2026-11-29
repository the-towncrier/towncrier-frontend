import { Link } from 'react-router-dom';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SEOHead } from '../components/SEOHead';
import { Gangan } from '../components/mascot/Gangan';
import { ArrowLeftIcon, SparklesIcon, CompassIcon } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen w-full bg-ink flex flex-col justify-between selection:bg-crier selection:text-white">
      <SEOHead
        title="404 · Lost in the Archives · Towncrier"
        description="The story or page you are looking for is not in the archive yet."
      />
      <SiteHeader />

      {/* Main Viewport Framed Like AI Studio */}
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28 flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-20 sm:px-8 sm:py-28 md:px-12 md:py-36 text-ink">
          <div className="mx-auto max-w-xl text-center flex flex-col items-center">
            {/* Gangan Mascot Emblem on Clean White Circle */}
            <div className="mb-6 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-white shadow-sm">
              <Gangan size={76} mood="curious" label="Gangan is searching for this missing page" />
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.25em] text-crier font-semibold">
              Error 404 · Missing Record
            </span>

            <h1 className="mt-3 font-tight text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-[0.98]">
              Lost in the <span className="font-serif font-normal italic text-crier">archives.</span>
            </h1>

            <p className="mt-4 max-w-md mx-auto text-sm sm:text-base text-stone leading-relaxed">
              The scroll or story you are looking for has been moved, renamed, or has not been written yet.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs sm:text-sm font-semibold text-canvas transition-transform duration-150 hover:bg-char active:scale-95 shadow-sm"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>Back to all stories</span>
              </Link>

              <Link
                to="/studio"
                className="inline-flex items-center gap-2 rounded-full bg-crier px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-crierdeep active:scale-95 shadow-sm"
              >
                <SparklesIcon className="h-4 w-4 text-amber-300" />
                <span>Create it in AI Studio</span>
              </Link>

              <Link
                to="/request"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-hair px-5 py-3 text-xs sm:text-sm font-semibold text-ink transition-colors hover:bg-hair/60"
              >
                <CompassIcon className="h-4 w-4 text-stone" />
                <span>Request this topic</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
