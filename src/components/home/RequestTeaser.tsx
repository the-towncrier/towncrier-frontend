import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpIcon, ArrowUpRightIcon, Loader2Icon } from 'lucide-react';
import { getStoryRequests } from '../../lib/data';
import { StoryRequest } from '../../types/story';

export function RequestTeaser() {
  const [requests, setRequests] = useState<StoryRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRequests() {
      try {
        const records = await getStoryRequests();
        const mapped: StoryRequest[] = (records || []).map((r) => ({
          id: r.id,
          text: r.topic,
          votes: r.votes || 1,
          status: r.status === 'In Research' ? 'In production' : r.status,
          type: r.category || 'General',
        }));
        mapped.sort((a, b) => (b.votes || 0) - (a.votes || 0));
        setRequests(mapped);
      } catch (err) {
        console.warn('Failed to load live story requests in teaser:', err);
        setRequests([]);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  return (
    <div className="flex flex-col rounded-[28px] sm:rounded-[32px] bg-paperwhite p-6 sm:p-10 md:p-14">
      <h2 className="font-tight text-3xl sm:text-4xl md:text-5xl font-bold leading-[1] tracking-[-0.04em]">
        You ask. <span className="font-serif font-normal italic text-stone">We dig.</span>
      </h2>
      <p className="mt-3 text-sm sm:text-base text-stone">Most-wanted stories right now.</p>

      {loading ? (
        <div className="mt-8 flex items-center justify-center py-10 text-stone">
          <Loader2Icon className="h-5 w-5 animate-spin" />
        </div>
      ) : requests.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-hair bg-canvas/40 p-6 text-center">
          <p className="font-tight text-base font-semibold text-ink">No requests in the queue yet.</p>
          <p className="mt-1 text-xs text-stone">
            Be the first to ask a story and rally the community to vote!
          </p>
        </div>
      ) : (
        <ol className="mt-8 space-y-2">
          {requests.slice(0, 3).map((r) => (
            <li key={r.id}>
              <Link
                to={`/request#request-${r.id}`}
                title={`Vote on: ${r.text}`}
                className="group flex items-center gap-4 rounded-2xl bg-canvas px-4 py-3.5 transition-all hover:bg-hair hover:scale-[1.01]"
              >
                <span className="flex w-14 shrink-0 items-center gap-1 font-mono text-xs text-stone group-hover:text-crier transition-colors">
                  <ArrowUpIcon className="h-3 w-3" /> {(r.votes || 0).toLocaleString()}
                </span>
                <span className="flex-1 text-sm font-medium group-hover:text-ink line-clamp-1">{r.text}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold text-crier shrink-0">
                  Vote &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      <Link
        to="/request"
        className="mt-8 inline-flex items-center gap-3 self-start whitespace-nowrap rounded-full bg-ink py-2 pl-5 pr-2 text-sm font-semibold text-canvas hover:bg-ink/90 transition-colors"
      >
        Request a story
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crier text-white">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </Link>
    </div>
  );
}