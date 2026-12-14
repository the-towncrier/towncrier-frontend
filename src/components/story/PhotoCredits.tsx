import { AiStory } from '../../types/aiStory';

/** Who took each photo and under which licence. Many licences require this, so it is always shown. */
export function PhotoCredits({ story }: { story: AiStory }) {
  if (!story.credits?.length) return null;
  return (
    <section aria-labelledby="photo-credits" className="bg-canvas px-4 py-10 text-ink sm:px-8 md:px-12">
      <div className="mx-auto max-w-4xl">
        <h2 id="photo-credits" className="font-mono text-xs font-bold uppercase tracking-wider text-stone">
          Photo credits
        </h2>
        <ol className="mt-3 space-y-1.5 text-xs leading-relaxed text-stone">
          {story.credits.map((credit, i) => (
            <li key={`${credit.src}-${i}`}>
              <span className="text-ink">{credit.caption || `Photo ${i + 1}`}</span>
              {' · '}
              {credit.creator}
              {' · '}
              {credit.licenseUrl ? (
                <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline hover:text-ink">
                  {credit.license}
                </a>
              ) : (
                credit.license
              )}
              {' · '}
              {credit.sourceUrl ? (
                <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                  {credit.source}
                </a>
              ) : (
                credit.source
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
