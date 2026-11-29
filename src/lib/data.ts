import { ApiError, apiRequest } from './api';

export type AdminRole = 'super_admin' | 'admin';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  status: 'active' | 'unsubscribed' | 'inactive';
  created_at: string;
}

export interface StoryRequestRecord {
  id: string;
  topic: string;
  why?: string;
  category: string;
  email?: string;
  votes: number;
  fee_amount: number;
  payment_ref?: string;
  status: 'Requested' | 'In Research' | 'Published' | 'Archived' | 'Refunded';
  created_at: string;
}

export interface DonationRecord {
  id: string;
  email?: string;
  is_anonymous: boolean;
  amount: number;
  frequency: 'once' | 'monthly';
  status: string;
  payment_ref?: string;
  created_at: string;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const json = (value: unknown) => JSON.stringify(value);
const segment = (value: string) => encodeURIComponent(value);
const errorMessage = (e: unknown, fallback: string) => (e instanceof Error && e.message) || fallback;

function getLocal<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveLocal<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (e) {
    console.error('LocalStorage save failed', e);
  }
}

// ---------------- NEWSLETTER ----------------
export async function addSubscriber(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    await apiRequest('/api/subscribers/', { method: 'POST', body: json({ email: email.trim().toLowerCase() }) });
    return { success: true };
  } catch (e) {
    console.error('addSubscriber failed:', e);
    return { success: false, error: errorMessage(e, 'Could not subscribe.') };
  }
}

export async function getSubscribers(): Promise<Subscriber[]> {
  return apiRequest<Subscriber[]>('/api/subscribers/');
}

export async function updateSubscriberStatus(
  email: string,
  status: 'active' | 'inactive' | 'unsubscribed'
): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return { success: false, error: 'Email is required' };
  try {
    await apiRequest('/api/subscribers/status/', { method: 'PATCH', body: json({ email: cleanEmail, status }) });
    return { success: true };
  } catch (e) {
    console.error('Subscriber status update failed:', e);
    return { success: false, error: errorMessage(e, 'Could not update the subscriber.') };
  }
}

export async function unsubscribeSubscriber(email: string): Promise<{ success: boolean; error?: string }> {
  return updateSubscriberStatus(email, 'unsubscribed');
}

// ---------------- STORY REQUESTS ----------------
export async function addStoryRequest(req: {
  topic: string;
  why?: string;
  category?: string;
  email?: string;
  votes?: number;
  fee_amount?: number;
  payment_ref?: string;
}): Promise<{ success: boolean; data?: StoryRequestRecord; error?: string }> {
  try {
    const data = await apiRequest<StoryRequestRecord>('/api/story-requests/', {
      method: 'POST',
      body: json({
        topic: req.topic.trim(),
        why: req.why?.trim() || '',
        category: req.category || 'General',
        email: req.email?.trim() || '',
        votes: req.votes ?? 1,
        fee_amount: req.fee_amount ?? 0,
        payment_ref: req.payment_ref || null,
        status: 'Requested',
      }),
    });
    return { success: true, data };
  } catch (e) {
    console.error('Story request save failed:', e);
    return { success: false, error: errorMessage(e, 'Could not save your request.') };
  }
}

export async function getStoryRequests(): Promise<StoryRequestRecord[]> {
  return apiRequest<StoryRequestRecord[]>('/api/story-requests/');
}

export async function updateStoryStatus(id: string, status: StoryRequestRecord['status']): Promise<boolean> {
  try {
    await apiRequest(`/api/story-requests/${segment(id)}/`, { method: 'PATCH', body: json({ status }) });
    return true;
  } catch (e) {
    console.error('Story request status update failed:', e);
    return false;
  }
}

// ---------------- DONATIONS ----------------
export async function addDonation(don: {
  email?: string;
  is_anonymous: boolean;
  amount: number;
  frequency: 'once' | 'monthly';
  payment_ref?: string;
}): Promise<{ success: boolean; data?: DonationRecord; error?: string }> {
  try {
    const data = await apiRequest<DonationRecord>('/api/donations/', {
      method: 'POST',
      body: json({
        email: don.is_anonymous ? '' : don.email?.trim() || '',
        is_anonymous: Boolean(don.is_anonymous),
        amount: don.amount,
        frequency: don.frequency,
        status: 'completed',
        payment_ref: don.payment_ref || null,
      }),
    });
    return { success: true, data };
  } catch (e) {
    console.error('Donation save failed:', e);
    return { success: false, error: errorMessage(e, 'Could not record your donation.') };
  }
}

export async function getDonations(): Promise<DonationRecord[]> {
  return apiRequest<DonationRecord[]>('/api/donations/');
}

export async function updateDonationStatus(id: string, status: 'completed' | 'refunded' | 'cancelled'): Promise<boolean> {
  try {
    await apiRequest(`/api/donations/${segment(id)}/`, { method: 'PATCH', body: json({ status }) });
    return true;
  } catch (e) {
    console.error('Donation status update failed:', e);
    return false;
  }
}

// ---------------- ADMIN MANAGEMENT ----------------
export async function getAdmins(): Promise<AdminUser[]> {
  return apiRequest<AdminUser[]>('/api/admins/');
}

export async function addAdmin(
  email: string,
  name: string,
  role: AdminRole = 'admin'
): Promise<{ success: boolean; admin?: AdminUser; error?: string }> {
  try {
    const admin = await apiRequest<AdminUser>('/api/admins/', {
      method: 'POST',
      body: json({ email: email.trim().toLowerCase(), name: name.trim(), role }),
    });
    return { success: true, admin };
  } catch (e) {
    return { success: false, error: errorMessage(e, 'Failed to add admin.') };
  }
}

export async function updateAdminRole(id: string, role: AdminRole): Promise<boolean> {
  try {
    await apiRequest(`/api/admins/${segment(id)}/`, { method: 'PATCH', body: json({ role }) });
    return true;
  } catch {
    return false;
  }
}

export async function removeAdmin(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    await apiRequest(`/api/admins/${segment(id)}/`, { method: 'DELETE' });
    return { success: true };
  } catch (e) {
    return { success: false, error: errorMessage(e, 'Network error removing admin.') };
  }
}

// User Story & Drafts System
export interface UserStoryRecord {
  id?: string;
  user_id?: string;
  slug: string;
  title: string;
  status: 'draft' | 'published';
  author_name: string;
  author_avatar?: string;
  story_data: any;
  script_data: any;
  created_at?: string;
  updated_at?: string;
}

const LS_USER_STORIES = 'towncrier_user_stories_db';

export async function saveUserStoryToDb(storyRecord: UserStoryRecord): Promise<{ success: boolean; data?: UserStoryRecord }> {
  // Always update local storage first for immediate resilience
  try {
    const raw = localStorage.getItem(LS_USER_STORIES);
    const list: UserStoryRecord[] = raw ? JSON.parse(raw) : [];
    const idx = list.findIndex((s) => s.slug === storyRecord.slug);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...storyRecord, updated_at: new Date().toISOString() };
    } else {
      list.unshift({ ...storyRecord, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    }
    localStorage.setItem(LS_USER_STORIES, JSON.stringify(list));
  } catch (e) {
    console.error('Local user story save error:', e);
  }

  try {
    await apiRequest(`/api/user-stories/${segment(storyRecord.slug)}/`, {
      method: 'PUT',
      body: json({
        title: storyRecord.title,
        prompt: storyRecord.story_data?.hook || storyRecord.title,
        author_name: storyRecord.author_name || 'Storyteller',
        author_avatar: storyRecord.author_avatar ?? null,
        cover_image: storyRecord.story_data?.image || null,
        is_published: storyRecord.status === 'published',
        is_archived: false,
        content: {
          story: storyRecord.story_data,
          script: storyRecord.script_data,
        },
      }),
    });
  } catch (e) {
    console.error('User story save failed:', e);
    return { success: false, data: storyRecord };
  }

  return { success: true, data: storyRecord };
}

export async function getUserStoriesFromDb(userId?: string): Promise<UserStoryRecord[]> {
  const deletedSlugs = (() => {
    try {
      const raw = localStorage.getItem('towncrier_deleted_story_slugs');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  })();
  const deletedSet = new Set(deletedSlugs);

  let localList: UserStoryRecord[] = [];
  try {
    const raw = localStorage.getItem(LS_USER_STORIES);
    if (raw) localList = JSON.parse(raw);
    localList = localList.filter((s) => !deletedSet.has(s.slug));
    if (userId) {
      localList = localList.filter((s) => !s.user_id || s.user_id === userId);
    }
  } catch {}

  try {
    const query = userId && UUID_REGEX.test(userId) ? `?author_id=${segment(userId)}` : '';
    const data = await apiRequest<any[]>(`/api/user-stories/${query}`);
    if (data.length > 0) {
      for (const item of data) {
        if (item.is_archived && item.slug) {
          deletedSet.add(item.slug);
        }
      }
      try {
        localStorage.setItem('towncrier_deleted_story_slugs', JSON.stringify(Array.from(deletedSet)));
      } catch {}

      const dbRecords: UserStoryRecord[] = data
        .filter((item: any) => !item.is_archived && !deletedSet.has(item.slug))
        .map((item: any) => ({
          id: item.id,
          user_id: item.author_id,
          slug: item.slug,
          title: item.title,
          status: item.is_published ? 'published' : 'draft',
          author_name: item.author_name,
          author_avatar: item.author_avatar,
          story_data: item.content?.story || {
            slug: item.slug,
            title: item.title,
            hook: item.prompt,
            image: item.cover_image,
            status: item.is_published ? 'published' : 'draft',
          },
          script_data: item.content?.script || null,
          created_at: item.created_at,
          updated_at: item.updated_at,
        }));

      // Merge server data with localList, preferring server records
      const map = new Map<string, UserStoryRecord>();
      dbRecords.forEach((r) => map.set(r.slug, r));
      localList.forEach((r) => {
        if (!map.has(r.slug)) map.set(r.slug, r);
      });
      return Array.from(map.values()).filter((s) => !deletedSet.has(s.slug));
    }
  } catch (e) {
    console.warn('getUserStories error:', e);
  }

  return localList.filter((s) => !deletedSet.has(s.slug));
}

/**
 * Persists an Editorial Story (including "Coming Soon" stories, custom admin stories,
 * or Requested Stories) to `user_stories` so status changes and Studio drafts/publishes
 * are visible across browsers & devices.
 */
export async function syncEditorialStoryToDb(story: any, statusOverride?: 'published' | 'in-research'): Promise<boolean> {
  if (!story || !story.slug) return false;
  const effectiveStatus: 'published' | 'in-research' =
    statusOverride || (story.status === 'published' ? 'published' : 'in-research');

  const editorialStoryPayload = {
    ...story,
    status: effectiveStatus,
    isEditorial: true,
    isUserStory: false,
    draft: effectiveStatus !== 'published',
  };

  const { success } = await saveUserStoryToDb({
    slug: story.slug,
    title: story.title || story.slug,
    status: effectiveStatus === 'published' ? 'published' : 'draft',
    author_name: story.authorName || 'Towncrier Editorial',
    author_avatar: story.authorAvatar,
    story_data: editorialStoryPayload,
    script_data: (story as any).scriptData || null,
  });

  return success;
}

/**
 * Hydrates all Editorial Story status overrides, published Studio stories, and archived tombstones
 * from the backend into local cache so `getAllStories()` and `getPublishedStories()` reflect the
 * live database for every website visitor on every device.
 */
export async function hydrateEditorialStoriesFromDb(): Promise<boolean> {
  try {
    const data = await apiRequest<any[]>('/api/user-stories/');

    const rawDeleted = localStorage.getItem('towncrier_deleted_story_slugs');
    const deletedSet = new Set<string>(rawDeleted ? JSON.parse(rawDeleted) : []);

    const rawOverrides = localStorage.getItem('towncrier_story_status_overrides');
    const overrides: Record<string, 'published' | 'in-research'> = rawOverrides ? JSON.parse(rawOverrides) : {};

    const rawCustom = localStorage.getItem('towncrier_custom_stories');
    const customList: any[] = rawCustom ? JSON.parse(rawCustom) : [];
    const customMap = new Map<string, any>();
    for (const c of customList) {
      if (c && c.slug) customMap.set(c.slug, c);
    }

    for (const row of data) {
      if (!row || !row.slug) continue;

      if (row.is_archived) {
        deletedSet.add(row.slug);
        customMap.delete(row.slug);
        continue;
      }

      const storyObj = row.content?.story;
      const isEditorialRow =
        Boolean(storyObj?.isEditorial) || storyObj?.isUserStory === false || row.author_name === 'Towncrier Editorial';

      if (isEditorialRow) {
        const mappedStatus: 'published' | 'in-research' = row.is_published ? 'published' : 'in-research';
        overrides[row.slug] = mappedStatus;

        if (storyObj && typeof storyObj === 'object') {
          customMap.set(row.slug, {
            ...storyObj,
            slug: row.slug,
            title: row.title || storyObj.title,
            image: row.cover_image || storyObj.image,
            status: mappedStatus,
            isEditorial: true,
            isUserStory: false,
            draft: !row.is_published,
          });
        }
      }
    }

    localStorage.setItem('towncrier_deleted_story_slugs', JSON.stringify(Array.from(deletedSet)));
    localStorage.setItem('towncrier_story_status_overrides', JSON.stringify(overrides));
    localStorage.setItem('towncrier_custom_stories', JSON.stringify(Array.from(customMap.values())));
    return true;
  } catch (e) {
    console.warn('hydrateEditorialStoriesFromDb warning:', e);
    return false;
  }
}

export async function setUserStoryStatusInDb(slug: string, status: 'draft' | 'published'): Promise<boolean> {
  try {
    const raw = localStorage.getItem(LS_USER_STORIES);
    if (raw) {
      let list: UserStoryRecord[] = JSON.parse(raw);
      list = list.map((s) => (s.slug === slug ? { ...s, status, updated_at: new Date().toISOString() } : s));
      localStorage.setItem(LS_USER_STORIES, JSON.stringify(list));
    }
  } catch {}

  try {
    await apiRequest(`/api/user-stories/${segment(slug)}/`, { method: 'PATCH', body: json({ status }) });
    return true;
  } catch (e) {
    console.error('Story status update failed:', e);
    return false;
  }
}

export async function publishUserStoryInDb(slug: string): Promise<boolean> {
  return setUserStoryStatusInDb(slug, 'published');
}

export async function deleteUserStoryFromDb(slug: string): Promise<boolean> {
  try {
    const rawDeleted = localStorage.getItem('towncrier_deleted_story_slugs');
    const deletedList: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
    if (!deletedList.includes(slug)) {
      deletedList.push(slug);
      localStorage.setItem('towncrier_deleted_story_slugs', JSON.stringify(deletedList));
    }

    const raw = localStorage.getItem(LS_USER_STORIES);
    if (raw) {
      let list: UserStoryRecord[] = JSON.parse(raw);
      list = list.filter((s) => s.slug !== slug);
      localStorage.setItem(LS_USER_STORIES, JSON.stringify(list));
    }
  } catch {}

  try {
    await apiRequest(`/api/user-stories/${segment(slug)}/`, { method: 'DELETE' });
    return true;
  } catch (e) {
    console.error('Story delete failed:', e);
    return false;
  }
}

export interface AdminUserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  token_balance: number;
  referral_code: string;
  referred_by?: string | null;
  referrals_count: number;
  referred_users?: string[];
  stories_count: number;
  published_stories_count: number;
  status: 'active' | 'inactive' | 'new';
  last_active_at: string;
  created_at: string;
}

/** Creates or refreshes the signed-in user's own profile; the server takes the email from the token. */
export async function syncUserProfileToDb(profile: {
  id: string;
  name?: string;
  avatar_url?: string;
  referred_by?: string | null;
}): Promise<void> {
  await apiRequest(`/api/profiles/${segment(profile.id)}/`, {
    method: 'PUT',
    body: json({ name: profile.name, avatar_url: profile.avatar_url, referred_by: profile.referred_by ?? null }),
  });
}

export async function getAllUsersForAdmin(): Promise<AdminUserProfile[]> {
  const [profiles, referrals, stories] = await Promise.all([
    apiRequest<any[]>('/api/profiles/'),
    apiRequest<any[]>('/api/referrals/'),
    apiRequest<any[]>('/api/user-stories/'),
  ]);

  const referredByCode = new Map<string, string[]>();
  for (const r of referrals) {
    const code = (r.referrer_code || '').toUpperCase();
    referredByCode.set(code, [...(referredByCode.get(code) || []), r.referred_email]);
  }

  const storiesByAuthor = new Map<string, { total: number; published: number }>();
  for (const story of stories) {
    const stats = storiesByAuthor.get(story.author_id) || { total: 0, published: 0 };
    stats.total += 1;
    if (story.is_published) stats.published += 1;
    storiesByAuthor.set(story.author_id, stats);
  }

  const nowMs = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const SEVEN_DAYS_MS = 7 * ONE_DAY_MS;

  return profiles.map((raw) => {
    const referredList = referredByCode.get((raw.referral_code || '').toUpperCase()) || [];
    const storyStats = storiesByAuthor.get(raw.id) || { total: 0, published: 0 };
    const createdMs = new Date(raw.created_at).getTime();
    const lastActiveMs = new Date(raw.last_active_at || raw.created_at).getTime();
    const status: AdminUserProfile['status'] =
      raw.status === 'inactive' || nowMs - lastActiveMs >= SEVEN_DAYS_MS
        ? 'inactive'
        : nowMs - createdMs < ONE_DAY_MS
        ? 'new'
        : 'active';
    return {
      id: raw.id,
      email: raw.email,
      name: raw.name,
      avatar_url: raw.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${raw.email}`,
      token_balance: raw.token_balance,
      referral_code: raw.referral_code || '',
      referred_by: raw.referred_by || null,
      referrals_count: referredList.length,
      referred_users: referredList,
      stories_count: storyStats.total,
      published_stories_count: storyStats.published,
      status,
      last_active_at: raw.last_active_at || raw.created_at,
      created_at: raw.created_at,
    };
  });
}

async function patchUserProfile(userId: string, patch: { token_balance?: number; status?: string }): Promise<boolean> {
  if (!UUID_REGEX.test(userId)) return false;
  try {
    await apiRequest(`/api/profiles/${segment(userId)}/`, { method: 'PATCH', body: json(patch) });
    return true;
  } catch (e) {
    console.error('Profile update failed:', e);
    return false;
  }
}

export async function updateUserTokenBalanceInDb(userId: string, newBalance: number): Promise<boolean> {
  return patchUserProfile(userId, { token_balance: newBalance });
}

export async function getUserTokenBalanceFromDb(userId: string): Promise<number | null> {
  if (!userId || !UUID_REGEX.test(userId)) return null;
  const profile = await apiRequest<{ token_balance: number }>(`/api/profiles/${segment(userId)}/`);
  return profile.token_balance;
}

export async function saveUserTokenBalanceToDb(userId: string, balance: number): Promise<boolean> {
  if (!userId) return false;
  return patchUserProfile(userId, { token_balance: balance });
}

// =============================================================
// INBOX — reader messages, email replies & story notes
// =============================================================

export type InboxMessageType = 'email_reply' | 'direct_message' | 'story_feedback';
export type InboxStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface InboxReply {
  id: string;
  admin_email: string;
  admin_name?: string;
  subject: string;
  body_html: string;
  template_id?: string;
  sent_at: string;
}

export interface InboxMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  content: string;
  message_type: InboxMessageType;
  source_context?: string | null;
  status: InboxStatus;
  starred?: boolean;
  replies: InboxReply[];
  created_at: string;
}

const LS_INBOX = 'towncrier_inbox_messages';
const INBOX_POLL_INTERVAL_MS = 15_000;

function makeId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function normaliseInbox(row: any): InboxMessage {
  return {
    id: row.id,
    sender_name: row.sender_name || (row.sender_email ? String(row.sender_email).split('@')[0] : 'Reader'),
    sender_email: row.sender_email || '',
    subject: row.subject || '(no subject)',
    content: row.content || '',
    message_type: (row.message_type || 'direct_message') as InboxMessageType,
    source_context: row.source_context ?? null,
    status: (row.status || 'unread') as InboxStatus,
    starred: Boolean(row.starred),
    replies: Array.isArray(row.replies) ? row.replies : [],
    created_at: row.created_at || new Date().toISOString(),
  };
}

/** Admin helper: insert a realistic test reader correspondence. */
export async function createInboxTestMessage(
  type: InboxMessageType = 'direct_message'
): Promise<{ success: boolean; id?: string; error?: string }> {
  const id = makeId();
  const testMsg: InboxMessage = {
    id,
    sender_name: type === 'email_reply' ? 'Chukwuma Obi' : 'Amina Bello',
    sender_email: type === 'email_reply' ? 'chukwuma.obi@example.com' : 'amina.bello@bayero.edu.ng',
    subject: type === 'email_reply' ? 'Re: The Night Freedom Arrived in Lagos' : 'Historical Archive Inquiry: Groundnut Pyramids',
    content:
      type === 'email_reply'
        ? 'Thank you for this extraordinary newsletter dispatch. The archival soundscape made me feel like I was standing right there under the night sky in 1960.'
        : 'Hello Towncrier editorial team, we recently cataloged a personal family archive of medium-format color photographs from 1958. Would your team be interested in featuring these oral accounts for an upcoming story?',
    message_type: type,
    source_context:
      type === 'email_reply'
        ? 'In response to newsletter dispatch: The Night Freedom Arrived'
        : 'Direct correspondence sent to inbox@thetowncrier.fyi',
    status: 'unread',
    starred: true,
    replies: [],
    created_at: new Date().toISOString(),
  };

  const local = getLocal<InboxMessage>(LS_INBOX);
  saveLocal(LS_INBOX, [testMsg, ...local]);

  try {
    await apiRequest('/api/inbox/', {
      method: 'POST',
      body: json({
        id: testMsg.id,
        sender_name: testMsg.sender_name,
        sender_email: testMsg.sender_email,
        subject: testMsg.subject,
        content: testMsg.content,
        message_type: testMsg.message_type,
        source_context: testMsg.source_context,
        status: 'unread',
        starred: true,
        replies: [],
      }),
    });
    return { success: true, id: testMsg.id };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Database insert failed' };
  }
}

/** Admin: load inbox messages (purging any legacy mock seeds). */
export async function getInboxMessages(): Promise<InboxMessage[]> {
  try {
    const raw = localStorage.getItem(LS_INBOX);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter((m: any) => m && m.id && !m.id.startsWith('seed-msg-') && !m.id.startsWith('mock-'));
        localStorage.setItem(LS_INBOX, JSON.stringify(cleaned));
      }
    }
  } catch {
    // ignore local storage errors
  }

  try {
    const data = await apiRequest<any[]>('/api/inbox/');
    const real = data
      .filter((m: any) => m && m.id && !m.id.startsWith('seed-msg-') && !m.id.startsWith('mock-'))
      .map(normaliseInbox);
    saveLocal(LS_INBOX, real);
    return real;
  } catch (e) {
    console.warn('getInboxMessages error:', e);
  }

  return getLocal<InboxMessage>(LS_INBOX)
    .filter((m) => m && m.id && !m.id.startsWith('seed-msg-') && !m.id.startsWith('mock-'))
    .map(normaliseInbox);
}

async function patchInbox(id: string, patch: Partial<InboxMessage>): Promise<boolean> {
  const local = getLocal<InboxMessage>(LS_INBOX);
  if (local.some((m) => m.id === id)) {
    saveLocal(
      LS_INBOX,
      local.map((m) => (m.id === id ? { ...m, ...patch } : m))
    );
  }
  try {
    await apiRequest(`/api/inbox/${segment(id)}/`, { method: 'PATCH', body: json(patch) });
    return true;
  } catch {
    return false;
  }
}

export function setInboxStatus(id: string, status: InboxStatus) {
  return patchInbox(id, { status });
}

export function setInboxStarred(id: string, starred: boolean) {
  return patchInbox(id, { starred });
}

/** Admin: log a sent reply against the conversation and mark it replied. */
export async function appendInboxReply(
  messageOrId: InboxMessage | string,
  reply: Omit<InboxReply, 'id' | 'sent_at'>
): Promise<InboxMessage | null> {
  const id = typeof messageOrId === 'string' ? messageOrId : messageOrId.id;
  const currentMessages = getLocal<InboxMessage>(LS_INBOX);
  let existing = currentMessages.find((m) => m.id === id);

  if (!existing && typeof messageOrId !== 'string') {
    existing = messageOrId;
  }

  // If not found locally, fetch the latest message to preserve any existing replies
  if (!existing) {
    try {
      existing = normaliseInbox(await apiRequest(`/api/inbox/${segment(id)}/`));
    } catch (e) {
      console.warn('Could not fetch message for reply append:', e);
    }
  }

  const existingReplies = Array.isArray(existing?.replies) ? existing!.replies : [];
  const full: InboxReply = { ...reply, id: makeId(), sent_at: new Date().toISOString() };
  const updatedReplies = [...existingReplies, full];

  await patchInbox(id, { replies: updatedReplies, status: 'replied' });

  const updatedMessage: InboxMessage = existing
    ? { ...existing, replies: updatedReplies, status: 'replied' }
    : {
        id,
        sender_name: 'Reader',
        sender_email: '',
        subject: reply.subject,
        content: '',
        message_type: 'email_reply',
        status: 'replied',
        starred: false,
        replies: updatedReplies,
        created_at: new Date().toISOString(),
      };

  return updatedMessage;
}

export async function deleteInboxMessage(id: string): Promise<boolean> {
  saveLocal(
    LS_INBOX,
    getLocal<InboxMessage>(LS_INBOX).filter((m) => m.id !== id)
  );
  try {
    await apiRequest(`/api/inbox/${segment(id)}/`, { method: 'DELETE' });
    return true;
  } catch {
    return false;
  }
}

/** Polls for new inbox rows and reports each one once. Returns an unsubscribe function. */
export function subscribeToInbox(onInsert: (msg: InboxMessage) => void): () => void {
  const seen = new Set<string>();
  let primed = false;

  const poll = async () => {
    try {
      const rows = await apiRequest<any[]>('/api/inbox/');
      for (const row of [...rows].reverse()) {
        if (seen.has(row.id)) continue;
        seen.add(row.id);
        if (primed) onInsert(normaliseInbox(row));
      }
      primed = true;
    } catch {}
  };

  poll();
  const timer = setInterval(poll, INBOX_POLL_INTERVAL_MS);
  return () => clearInterval(timer);
}

// ============================================================================
// EMAIL OUTBOX (Sent Emails Tracking)
// ============================================================================
export interface OutboxEmailRecord {
  id?: string;
  recipient_email: string;
  recipient_name?: string;
  admin_name?: string;
  subject: string;
  template_id: string;
  template_name?: string;
  category?: string;
  status: 'sent' | 'failed' | 'delivered';
  resend_id?: string;
  body_preview?: string;
  created_at?: string;
}

/** Utility to strip HTML tags, decode cut-off entities, and clean email snippets */
export function cleanEmailSnippet(raw?: string, maxLen?: number): string {
  if (!raw) return '';
  const text = raw
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<br\s*[\/]?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    // Catch &nbsp with or without semicolon
    .replace(/&nbsp;?/gi, ' ')
    .replace(/&amp;?/gi, '&')
    .replace(/&quot;?/gi, '"')
    .replace(/&#39;?/gi, "'")
    .replace(/&lt;?/gi, '<')
    .replace(/&gt;?/gi, '>')
    .replace(/&#x27;?/gi, "'")
    .replace(/&#x2F;?/gi, '/')
    // Clean cut-off undefined / null tokens
    .replace(/\bundefine[d]?\b/gi, '')
    .replace(/\bnull\b/gi, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();

  if (typeof maxLen === 'number' && maxLen > 0 && text.length > maxLen) {
    return text.slice(0, maxLen).trim() + '...';
  }
  return text;
}

/** Parses incoming email body to separate the reader's actual new reply from the quoted historical chain. */
export function parseEmailReply(raw?: string): { replyBody: string; quotedChain: string } {
  const cleaned = cleanEmailSnippet(raw);
  if (!cleaned) return { replyBody: '', quotedChain: '' };

  // Match 'On <date> ... wrote:' pattern (with or without newline)
  const onWroteRegex = /^(.*?)(?:[\r\n\s]+|^)(On\s+[A-Za-z]+,\s+[A-Za-z]+\s+\d{1,2},.*?(?:wrote|said):[\s\S]*)$/is;
  const match1 = cleaned.match(onWroteRegex);
  if (match1 && match1[1].trim()) {
    return { replyBody: match1[1].trim(), quotedChain: match1[2].trim() };
  }

  // Match 'On <date> at <time> ... wrote:'
  const onAtRegex = /^(.*?)(?:[\r\n\s]+|^)(On\s+.*?at\s+.*?(?:wrote|said):[\s\S]*)$/is;
  const match2 = cleaned.match(onAtRegex);
  if (match2 && match2[1].trim()) {
    return { replyBody: match2[1].trim(), quotedChain: match2[2].trim() };
  }

  // Match '-----Original Message-----'
  const origMsg = /^(.*?)(?:[\r\n\s]+|^)(-----Original Message-----[\s\S]*)$/is;
  const match3 = cleaned.match(origMsg);
  if (match3 && match3[1].trim()) {
    return { replyBody: match3[1].trim(), quotedChain: match3[2].trim() };
  }

  return { replyBody: cleaned, quotedChain: '' };
}

export async function clearAllInboxMessages(): Promise<boolean> {
  saveLocal(LS_INBOX, []);
  try {
    await apiRequest('/api/inbox/', { method: 'DELETE' });
    return true;
  } catch {
    return false;
  }
}

export async function clearAllOutboxEmails(): Promise<boolean> {
  saveLocal(LS_OUTBOX, []);
  try {
    await apiRequest('/api/outbox/', { method: 'DELETE' });
    return true;
  } catch {
    return false;
  }
}

const LS_OUTBOX = 'towncrier_outbox_emails';

export async function recordOutboxEmail(entry: OutboxEmailRecord): Promise<OutboxEmailRecord> {
  const item: OutboxEmailRecord = {
    ...entry,
    admin_name: entry.admin_name || 'Towncrier Editorial',
    status: (['sent', 'delivered', 'failed'].includes(entry.status || '') ? entry.status : 'sent') as any,
    created_at: entry.created_at || new Date().toISOString(),
  };

  try {
    const data = await apiRequest<OutboxEmailRecord>('/api/outbox/', {
      method: 'POST',
      body: json({
        ...(item.id && UUID_REGEX.test(item.id) ? { id: item.id } : {}),
        recipient_email: item.recipient_email,
        recipient_name: item.recipient_name || item.recipient_email.split('@')[0],
        admin_name: item.admin_name,
        subject: item.subject,
        template_id: item.template_id || 'custom',
        template_name: item.template_name || 'Dispatch',
        category: item.category || 'general',
        status: item.status || 'sent',
        resend_id: item.resend_id || null,
        body_preview: item.body_preview || null,
      }),
    });
    item.id = data.id;
    item.created_at = data.created_at;
  } catch (e) {
    console.error('Failed to record outbox email:', e);
  }

  const localList = getLocal<OutboxEmailRecord>(LS_OUTBOX);
  saveLocal(LS_OUTBOX, [item, ...localList.filter((x) => x.id !== item.id)]);

  return item;
}

export async function getOutboxEmails(): Promise<OutboxEmailRecord[]> {
  // Purge any cached seed/mock entries from local storage
  try {
    const raw = localStorage.getItem(LS_OUTBOX);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(
          (m) => m && m.id && !m.id.startsWith('mock-') && !m.id.startsWith('seed-') && !m.id.startsWith('test-')
        );
        localStorage.setItem(LS_OUTBOX, JSON.stringify(cleaned));
      }
    }
  } catch {}

  try {
    const data = await apiRequest<OutboxEmailRecord[]>('/api/outbox/');
    saveLocal(LS_OUTBOX, data);
    return data;
  } catch (e) {
    console.warn('getOutboxEmails error:', e);
  }

  return getLocal<OutboxEmailRecord>(LS_OUTBOX).filter(
    (m) => m && m.id && !m.id.startsWith('mock-') && !m.id.startsWith('seed-') && !m.id.startsWith('test-')
  );
}

export async function deleteOutboxEmail(id: string): Promise<boolean> {
  saveLocal(
    LS_OUTBOX,
    getLocal<OutboxEmailRecord>(LS_OUTBOX).filter((m) => m.id !== id)
  );

  if (!UUID_REGEX.test(id)) return true;
  try {
    await apiRequest(`/api/outbox/${segment(id)}/`, { method: 'DELETE' });
    return true;
  } catch {
    return false;
  }
}

export async function getLiveStoryAndScript(slug: string): Promise<{ story: any | null; script: any | null }> {
  // Server first so live backend state always takes precedence across devices
  try {
    const data = await apiRequest<any>(`/api/user-stories/${segment(slug)}/`);

    if (!data.is_archived) {
      const rawStory = data.content?.story;
      const isEditorialStory =
        Boolean(rawStory?.isEditorial) || rawStory?.isUserStory === false || data.author_name === 'Towncrier Editorial';

      const storyObj = rawStory
        ? { ...rawStory }
        : {
            slug: data.slug,
            title: data.title,
            hook: data.prompt || data.title,
            summary: data.prompt || data.title,
            image: data.cover_image || '',
            authorName: data.author_name || 'Storyteller',
            authorAvatar: data.author_avatar,
            authorId: data.author_id,
            isUserStory: !isEditorialStory,
            status: data.is_published ? 'published' : isEditorialStory ? 'in-research' : 'draft',
            readMinutes: 6,
            categories: ['Community Archive'],
            theme: { bg: '#0f131c', fg: '#f1f2f4', accent: '#9db4f0', muted: '#737c90', surface: '#161b26', onAccent: '#0f131c' },
          };

      storyObj.status = data.is_published ? 'published' : isEditorialStory ? 'in-research' : 'draft';
      storyObj.authorName = data.author_name || storyObj.authorName;
      storyObj.authorAvatar = data.author_avatar || storyObj.authorAvatar;
      storyObj.authorId = data.author_id || storyObj.authorId;
      storyObj.isUserStory = !isEditorialStory;
      storyObj.isEditorial = isEditorialStory;

      const scriptObj = data.content?.script || null;
      return { story: storyObj, script: scriptObj };
    }
  } catch (e) {
    if (!(e instanceof ApiError && e.status === 404)) {
      console.warn('Error fetching story:', e);
    }
  }

  // Fallback to local cache / localStorage if offline
  try {
    const rawUserStories = localStorage.getItem('towncrier_user_stories_db');
    if (rawUserStories) {
      const list = JSON.parse(rawUserStories);
      const match = list.find((s: any) => s.slug === slug);
      if (match) {
        const rawStory = match.story_data;
        const isEditorialStory =
          Boolean(rawStory?.isEditorial) || rawStory?.isUserStory === false || match.author_name === 'Towncrier Editorial';

        return {
          story: rawStory
            ? {
                ...rawStory,
                isUserStory: !isEditorialStory,
                isEditorial: isEditorialStory,
              }
            : {
                slug: match.slug,
                title: match.title,
                hook: match.prompt || match.title,
                summary: match.prompt || match.title,
                image: match.cover_image || '',
                authorName: match.author_name || 'Storyteller',
                authorAvatar: match.author_avatar,
                authorId: match.user_id,
                isUserStory: !isEditorialStory,
                status: match.status || 'published',
                readMinutes: 6,
                categories: ['Community Archive'],
                theme: { bg: '#0f131c', fg: '#f1f2f4', accent: '#9db4f0', muted: '#737c90', surface: '#161b26', onAccent: '#0f131c' },
              },
          script: match.script_data || null,
        };
      }
    }
  } catch {}

  return { story: null, script: null };
}
