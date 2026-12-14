import { apiRequest } from './api';

export type StoryJobStatus = 'queued' | 'running' | 'succeeded' | 'failed' | 'rejected';

export interface StoryJob {
  id: string;
  status: StoryJobStatus;
  step: number;
  topic: string;
  era: string;
  tone: string;
  region: string;
  editorial: boolean;
  failure_reason: string;
  suggestions: string[];
  story_slug: string | null;
  created_at: string;
  finished_at: string | null;
}

export interface StoryJobInput {
  topic: string;
  era?: string;
  tone?: 'dramatic' | 'cheeky' | 'solemn' | 'investigative';
  region?: 'Nigeria' | 'Global';
  /** Admin only: an editorial story, rewriting `target_slug` or drafting for `story_request_id`. */
  editorial?: boolean;
  target_slug?: string;
  story_request_id?: string;
}

export const STORY_JOB_STEPS = [
  { label: 'Checking your topic…', ganganLine: 'Making sure this is a story worth telling…' },
  { label: 'Researching…', ganganLine: 'Digging through the history books…' },
  { label: 'Writing the story…', ganganLine: 'Working out how this story should be told…' },
  { label: 'Finding real photos…', ganganLine: 'Hunting for real photos from the time…' },
  { label: 'Laying out the pages…', ganganLine: 'Tidying up the last pages…' },
];

const POLL_INTERVAL_MS = 2500;

export const isActiveJob = (job: StoryJob | null | undefined) => job?.status === 'queued' || job?.status === 'running';

export function startStoryJob(input: StoryJobInput): Promise<StoryJob> {
  return apiRequest<StoryJob>('/api/stories/generations/', { method: 'POST', body: JSON.stringify(input) });
}

export function getStoryJob(id: string): Promise<StoryJob> {
  return apiRequest<StoryJob>(`/api/stories/generations/${encodeURIComponent(id)}/`);
}

/** The caller's most recent jobs, newest first. */
export function listStoryJobs(): Promise<StoryJob[]> {
  return apiRequest<StoryJob[]>('/api/stories/generations/');
}

/** Polls until the job finishes. `onUpdate` sees every state; stop early with the signal. */
export async function waitForStoryJob(
  id: string,
  onUpdate: (job: StoryJob) => void,
  signal?: AbortSignal
): Promise<StoryJob | null> {
  while (!signal?.aborted) {
    let job: StoryJob | null = null;
    try {
      job = await getStoryJob(id);
    } catch (e) {
      // A dropped request is not a failed story; the job keeps running on the server.
      console.warn('Could not check the story job:', e);
    }
    if (signal?.aborted) return null;
    if (job) {
      onUpdate(job);
      if (!isActiveJob(job)) return job;
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }
  return null;
}
