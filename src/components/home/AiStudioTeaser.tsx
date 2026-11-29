import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Gangan } from '../mascot/Gangan';

export function AiStudioTeaser() {
  return (
    <section className="px-4 py-8 sm:px-6 md:py-12">
      <div className="relative overflow-hidden rounded-[32px] bg-ink p-8 md:p-12 text-canvas shadow-xl border border-white/10">
        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-criersoft/30 bg-crier/20 px-3.5 py-1 text-xs font-semibold text-criersoft">
              <Sparkles className="h-3.5 w-3.5 text-criersoft" />
              <span>Gangan AI Story Studio · 2 Free Tokens</span>
            </div>

            <h2 className="font-tight text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white">
              Create your own interactive history story.
            </h2>

            <p className="max-w-xl text-base text-canvas/70 leading-relaxed font-sans">
              Have a historical moment, legend, or cultural topic in mind? Ask Gangan AI to research, write chapters, compose soundscapes, and curate authentic archival photography in seconds.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 rounded-full bg-crier px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-crier/20 hover:bg-crierdeep transition-all active:scale-95"
              >
                <span>Launch Story Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-canvas/50">Free to try • 1-Click Publishing</span>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <div className="relative flex flex-col items-center">
              <div className="rounded-2xl bg-canvas px-4 py-2 text-xs font-bold text-ink shadow-xl mb-3">
                “Got a topic? Let’s write!”
              </div>
              <Gangan size={130} mood="excited" label="Gangan inviting you to create" />
            </div>
          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-crier/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-criersoft/10 blur-3xl pointer-events-none" />
      </div>
    </section>
  );
}
