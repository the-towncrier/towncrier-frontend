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

const LS_SUBSCRIBERS = 'towncrier_subscribers';
const LS_REQUESTS = 'towncrier_story_requests';
const LS_DONATIONS = 'towncrier_donations';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const json = (value: unknown) => JSON.stringify(value);
const segment = (value: string) => encodeURIComponent(value);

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

// ---------------- ADMIN AUTHENTICATION ----------------
export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ success: boolean; admin?: AdminUser; error?: string }> {
  try {
    const admin = await apiRequest<AdminUser>('/api/admins/login/', {
      method: 'POST',
      body: json({ email: email.trim().toLowerCase(), password: password.trim() }),
    });
    return { success: true, admin: { ...admin, role: (admin.role || 'admin') as AdminRole } };
  } catch (e) {
    if (!(e instanceof ApiError && e.status === 401)) {
      console.warn('Admin login check error:', e);
    }
  }
  return { success: false, error: 'Invalid admin credentials' };
}

// ---------------- NEWSLETTER ----------------
export async function addSubscriber(email: string): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();

  // Send the "Hear ye, hear ye! You're in." welcome email immediately
  try {
    const { sendWelcomeEmail } = await import('./email');
    sendWelcomeEmail({ email: cleanEmail }).catch((err) => {
      console.warn('Welcome email error upon subscription:', err);
    });
  } catch (err) {
    console.warn('Failed to load email dispatcher:', err);
  }

  try {
    await apiRequest('/api/subscribers/', { method: 'POST', body: json({ email: cleanEmail }) });
    const current = getLocal<Subscriber>(LS_SUBSCRIBERS);
    if (!current.some((s) => s.email.toLowerCase() === cleanEmail)) {
      saveLocal(LS_SUBSCRIBERS, [
        { id: `sub-${Date.now()}`, email: cleanEmail, status: 'active', created_at: new Date().toISOString() },
        ...current,
      ]);
    }
    return { success: true };
  } catch (e) {
    console.warn('addSubscriber failed, falling back to local storage', e);
  }

  const current = getLocal<Subscriber>(LS_SUBSCRIBERS);
  if (!current.some((s) => s.email.toLowerCase() === cleanEmail)) {
    const newSub: Subscriber = {
      id: `sub-${Date.now()}`,
      email: cleanEmail,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    saveLocal(LS_SUBSCRIBERS, [newSub, ...current]);
  }
  return { success: true };
}

export async function getSubscribers(): Promise<Subscriber[]> {
  try {
    return await apiRequest<Subscriber[]>('/api/subscribers/');
  } catch (e) {
    console.warn('Using local fallback for subscribers', e);
  }
  return getLocal<Subscriber>(LS_SUBSCRIBERS);
}

async function setSubscriberStatus(email: string, status: Subscriber['status']) {
  try {
    await apiRequest('/api/subscribers/status/', { method: 'PATCH', body: json({ email, status }) });
  } catch (e) {
    console.warn('Subscriber status update failed:', e);
  }

  const current = getLocal<Subscriber>(LS_SUBSCRIBERS);
  saveLocal(
    LS_SUBSCRIBERS,
    current.map((s) => (s.email.toLowerCase() === email ? { ...s, status } : s))
  );
}

export async function unsubscribeSubscriber(email: string): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return { success: false, error: 'Email is required' };
  await setSubscriberStatus(cleanEmail, 'unsubscribed');
  return { success: true };
}

export async function updateSubscriberStatus(
  email: string,
  status: 'active' | 'inactive' | 'unsubscribed'
): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return { success: false, error: 'Email is required' };
  await setSubscriberStatus(cleanEmail, status);
  return { success: true };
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
  const record: Partial<StoryRequestRecord> = {
    topic: req.topic.trim(),
    why: req.why?.trim() || '',
    category: req.category || 'General',
    email: req.email?.trim() || '',
    votes: req.votes ?? 1,
    fee_amount: req.fee_amount ?? 0,
    payment_ref: req.payment_ref || `TC-${Date.now().toString(36).toUpperCase()}`,
    status: 'Requested',
  };

  try {
    const data = await apiRequest<StoryRequestRecord>('/api/story-requests/', { method: 'POST', body: json(record) });
    const current = getLocal<StoryRequestRecord>(LS_REQUESTS);
    saveLocal(LS_REQUESTS, [data, ...current]);
    return { success: true, data };
  } catch (e) {
    console.warn('Story request save fallback:', e);
  }

  const current = getLocal<StoryRequestRecord>(LS_REQUESTS);
  const newReq: StoryRequestRecord = {
    ...(record as StoryRequestRecord),
    id: `req-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  saveLocal(LS_REQUESTS, [newReq, ...current]);
  return { success: true, data: newReq };
}

export async function getStoryRequests(): Promise<StoryRequestRecord[]> {
  try {
    return await apiRequest<StoryRequestRecord[]>('/api/story-requests/');
  } catch (e) {
    console.warn('Using local fallback for requests', e);
  }
  return getLocal<StoryRequestRecord>(LS_REQUESTS);
}

export async function updateStoryStatus(id: string, status: StoryRequestRecord['status']): Promise<boolean> {
  try {
    await apiRequest(`/api/story-requests/${segment(id)}/`, { method: 'PATCH', body: json({ status }) });
    return true;
  } catch (e) {
    console.warn('Story request status update failed, saving locally', e);
  }
  const current = getLocal<StoryRequestRecord>(LS_REQUESTS);
  saveLocal(
    LS_REQUESTS,
    current.map((r) => (r.id === id ? { ...r, status } : r))
  );
  return true;
}

// ---------------- DONATIONS ----------------
export async function addDonation(don: {
  email?: string;
  is_anonymous: boolean;
  amount: number;
  frequency: 'once' | 'monthly';
  payment_ref?: string;
}): Promise<{ success: boolean; data?: DonationRecord; error?: string }> {
  const record = {
    email: don.is_anonymous ? '' : don.email?.trim() || '',
    is_anonymous: Boolean(don.is_anonymous),
    amount: don.amount,
    frequency: don.frequency,
    status: 'completed',
    payment_ref: don.payment_ref || `TC-${Date.now().toString(36).toUpperCase().slice(-6)}`,
  };

  try {
    const data = await apiRequest<DonationRecord>('/api/donations/', { method: 'POST', body: json(record) });
    const current = getLocal<DonationRecord>(LS_DONATIONS);
    saveLocal(LS_DONATIONS, [data, ...current]);
    return { success: true, data };
  } catch (e) {
    console.warn('Donation save fallback:', e);
  }

  const current = getLocal<DonationRecord>(LS_DONATIONS);
  const newDon: DonationRecord = {
    ...record,
    id: `don-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  saveLocal(LS_DONATIONS, [newDon, ...current]);
  return { success: true, data: newDon };
}

export async function getDonations(): Promise<DonationRecord[]> {
  try {
    return await apiRequest<DonationRecord[]>('/api/donations/');
  } catch (e) {
    console.warn('Using local fallback for donations', e);
  }
  return getLocal<DonationRecord>(LS_DONATIONS);
}

export async function updateDonationStatus(id: string, status: 'completed' | 'refunded' | 'cancelled'): Promise<boolean> {
  try {
    await apiRequest(`/api/donations/${segment(id)}/`, { method: 'PATCH', body: json({ status }) });
  } catch (e) {
    console.warn('Donation status update fallback:', e);
  }
  const current = getLocal<DonationRecord>(LS_DONATIONS);
  saveLocal(
    LS_DONATIONS,
    current.map((d) => (d.id === id ? { ...d, status } : d))
  );
  return true;
}

// ---------------- ADMIN MANAGEMENT ----------------
export async function getAdmins(): Promise<AdminUser[]> {
  try {
    const data = await apiRequest<AdminUser[]>('/api/admins/');
    return data.map((d) => ({ ...d, role: (d.role || 'admin') as AdminRole }));
  } catch (e) {
    console.warn('getAdmins fallback:', e);
  }
  return [];
}

export async function addAdmin(
  email: string,
  password: string,
  name: string,
  role: AdminRole = 'admin'
): Promise<{ success: boolean; admin?: AdminUser; error?: string }> {
  try {
    const admin = await apiRequest<AdminUser>('/api/admins/', {
      method: 'POST',
      body: json({ email: email.trim().toLowerCase(), password: password.trim(), name: name.trim(), role }),
    });
    return { success: true, admin };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Failed to add admin.' };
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

export async function checkUserAdminRole(email?: string): Promise<AdminRole | null> {
  if (!email) return null;
  const clean = email.trim().toLowerCase();
  const envAdmin = (import.meta as any).env?.VITE_ADMIN_EMAIL;
  if (envAdmin && clean === envAdmin.toLowerCase()) {
    return 'super_admin';
  }
  try {
    const { role } = await apiRequest<{ role: AdminRole | null }>(`/api/admins/role/?email=${segment(clean)}`);
    return role;
  } catch {
    return null;
  }
}

export async function removeAdmin(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    await apiRequest(`/api/admins/${segment(id)}/`, { method: 'DELETE' });
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message || 'Network error removing admin.' };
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
        author_id: storyRecord.user_id && UUID_REGEX.test(storyRecord.user_id) ? storyRecord.user_id : null,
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
    console.warn('User story sync error (kept locally):', e);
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

  await saveUserStoryToDb({
    slug: story.slug,
    title: story.title || story.slug,
    status: effectiveStatus === 'published' ? 'published' : 'draft',
    author_name: story.authorName || 'Towncrier Editorial',
    author_avatar: story.authorAvatar,
    story_data: editorialStoryPayload,
    script_data: (story as any).scriptData || null,
  });

  return true;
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
  } catch {}
  return true;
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
  } catch {}
  return true;
}

const LS_REGISTERED_USERS = 'towncrier_registered_users';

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

export async function syncUserProfileToDb(profile: {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  token_balance?: number;
  referral_code?: string;
  referred_by?: string | null;
  status?: string;
}): Promise<boolean> {
  const cleanEmail = profile.email.trim().toLowerCase();
  const cleanCode = (profile.referral_code || profile.id.replace(/-/g, '').slice(0, 8)).toUpperCase();
  const now = new Date().toISOString();

  // Save to local cache
  const localList = getLocal<any>(LS_REGISTERED_USERS);
  const existingIdx = localList.findIndex((u) => u.email?.toLowerCase() === cleanEmail || u.id === profile.id);
  const mergedUser = {
    id: profile.id,
    email: cleanEmail,
    name: profile.name || cleanEmail.split('@')[0],
    avatar_url: profile.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanEmail}`,
    token_balance: typeof profile.token_balance === 'number' ? profile.token_balance : 2,
    referral_code: cleanCode,
    referred_by: profile.referred_by || null,
    status: profile.status || 'active',
    last_active_at: now,
    created_at: existingIdx >= 0 && localList[existingIdx].created_at ? localList[existingIdx].created_at : now,
    updated_at: now,
  };

  if (existingIdx >= 0) {
    localList[existingIdx] = { ...localList[existingIdx], ...mergedUser };
    saveLocal(LS_REGISTERED_USERS, localList);
  } else {
    saveLocal(LS_REGISTERED_USERS, [mergedUser, ...localList]);
  }

  if (UUID_REGEX.test(profile.id)) {
    try {
      await apiRequest(`/api/profiles/${segment(profile.id)}/`, {
        method: 'PUT',
        body: json({
          email: cleanEmail,
          name: mergedUser.name,
          avatar_url: mergedUser.avatar_url,
          token_balance: mergedUser.token_balance,
          referral_code: cleanCode,
          referred_by: mergedUser.referred_by,
          status: mergedUser.status,
        }),
      });
    } catch (e) {
      console.warn('syncUserProfileToDb error:', e);
    }
  }

  return true;
}

export async function getAllUsersForAdmin(): Promise<AdminUserProfile[]> {
  const localUsers = getLocal<any>(LS_REGISTERED_USERS);
  let dbProfiles: any[] = [];
  let allReferrals: any[] = getLocal<any>('towncrier_referrals_db');
  let allStories: any[] = getLocal<any>('towncrier_user_stories_db');

  const [profilesRes, referralsRes, storiesRes] = await Promise.allSettled([
    apiRequest<any[]>('/api/profiles/'),
    apiRequest<any[]>('/api/referrals/'),
    apiRequest<any[]>('/api/user-stories/'),
  ]);

  if (profilesRes.status === 'fulfilled') {
    dbProfiles = profilesRes.value;
  }
  if (referralsRes.status === 'fulfilled') {
    allReferrals = [...referralsRes.value, ...allReferrals];
  }
  if (storiesRes.status === 'fulfilled') {
    allStories = [...storiesRes.value, ...allStories];
  }

  // Merge dbProfiles and localUsers without duplicates
  const userMap = new Map<string, any>();

  // Add local users first
  for (const u of localUsers) {
    const key = (u.email || u.id || '').toLowerCase();
    if (key) userMap.set(key, u);
  }

  // Check current logged in user session if any
  try {
    const rawSession = localStorage.getItem('towncrier_user_session');
    if (rawSession) {
      const sess = JSON.parse(rawSession);
      if (sess?.email) {
        const key = sess.email.toLowerCase();
        if (!userMap.has(key)) {
          userMap.set(key, {
            id: sess.id || `usr_${Date.now()}`,
            email: sess.email,
            name: sess.name || sess.email.split('@')[0],
            avatar_url: sess.avatar_url,
            token_balance: 2,
            referral_code: (sess.id || '').slice(0, 8).toUpperCase(),
            last_active_at: new Date().toISOString(),
            created_at: sess.created_at || new Date().toISOString(),
          });
        }
      }
    }
  } catch {}

  // Merge DB profiles (they take precedence)
  for (const p of dbProfiles) {
    const key = (p.email || p.id || '').toLowerCase();
    if (key) {
      const existing = userMap.get(key) || {};
      userMap.set(key, { ...existing, ...p });
    }
  }

  // Group referrals by referrer_code and referrer_user_id
  const referralsByCode = new Map<string, string[]>();
  const referralsByUserId = new Map<string, string[]>();

  for (const r of allReferrals) {
    const code = (r.referrer_code || '').toUpperCase().trim();
    if (code) {
      const list = referralsByCode.get(code) || [];
      if (r.referred_email && !list.includes(r.referred_email)) {
        list.push(r.referred_email);
      }
      referralsByCode.set(code, list);
    }
    const uid = r.referrer_user_id || '';
    if (uid) {
      const list = referralsByUserId.get(uid) || [];
      if (r.referred_email && !list.includes(r.referred_email)) {
        list.push(r.referred_email);
      }
      referralsByUserId.set(uid, list);
    }
  }

  // Group stories by author_id
  const storiesByAuthor = new Map<string, { total: number; published: number }>();
  for (const s of allStories) {
    const aid = s.author_id || s.user_id || '';
    if (aid) {
      const cur = storiesByAuthor.get(aid) || { total: 0, published: 0 };
      cur.total += 1;
      if (s.is_published || s.status === 'published') cur.published += 1;
      storiesByAuthor.set(aid, cur);
    }
  }

  const result: AdminUserProfile[] = [];
  const nowMs = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const SEVEN_DAYS_MS = 7 * ONE_DAY_MS;

  for (const raw of userMap.values()) {
    const refCode = (raw.referral_code || (raw.id ? raw.id.replace(/-/g, '').slice(0, 8) : '')).toUpperCase();
    const referredList = [...(referralsByCode.get(refCode) || []), ...(referralsByUserId.get(raw.id) || [])].filter(
      (v, i, a) => a.indexOf(v) === i
    );

    const storyStats = storiesByAuthor.get(raw.id) || { total: 0, published: 0 };

    const createdAt = raw.created_at || new Date().toISOString();
    const lastActiveAt = raw.last_active_at || createdAt;
    const lastActiveMs = new Date(lastActiveAt).getTime();
    const createdMs = new Date(createdAt).getTime();

    let computedStatus: 'active' | 'inactive' | 'new' = 'active';
    if (raw.status === 'inactive') {
      computedStatus = 'inactive';
    } else if (nowMs - createdMs < ONE_DAY_MS) {
      computedStatus = 'new';
    } else if (nowMs - lastActiveMs < SEVEN_DAYS_MS) {
      computedStatus = 'active';
    } else {
      computedStatus = 'inactive';
    }

    result.push({
      id: raw.id || `usr_${refCode}`,
      email: raw.email || 'user@thetowncrier.fyi',
      name: raw.name || raw.email?.split('@')[0] || 'Storyteller',
      avatar_url: raw.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${raw.email || refCode}`,
      token_balance: typeof raw.token_balance === 'number' ? raw.token_balance : 2,
      referral_code: refCode,
      referred_by: raw.referred_by || null,
      referrals_count: referredList.length,
      referred_users: referredList,
      stories_count: storyStats.total,
      published_stories_count: storyStats.published,
      status: computedStatus,
      last_active_at: lastActiveAt,
      created_at: createdAt,
    });
  }

  return result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

async function patchUserProfile(userId: string, patch: { token_balance?: number; status?: string }): Promise<boolean> {
  if (!UUID_REGEX.test(userId)) return false;
  try {
    await apiRequest(`/api/profiles/${segment(userId)}/`, { method: 'PATCH', body: json(patch) });
    return true;
  } catch {
    return false;
  }
}

export async function updateUserTokenBalanceInDb(userId: string, newBalance: number, userEmail?: string): Promise<boolean> {
  const localList = getLocal<any>(LS_REGISTERED_USERS);
  const idx = localList.findIndex(
    (u) => u.id === userId || (userEmail && u.email?.toLowerCase() === userEmail.toLowerCase())
  );

  if (idx >= 0) {
    localList[idx].token_balance = newBalance;
    localList[idx].updated_at = new Date().toISOString();
    saveLocal(LS_REGISTERED_USERS, localList);
  }

  await patchUserProfile(userId, { token_balance: newBalance });
  return true;
}

// User Profiles & Token Balance synchronization
export async function getUserTokenBalanceFromDb(userId: string): Promise<number | null> {
  if (!userId || !UUID_REGEX.test(userId)) return null;
  try {
    const profile = await apiRequest<{ token_balance: number }>(`/api/profiles/${segment(userId)}/`);
    if (typeof profile.token_balance === 'number') {
      return profile.token_balance;
    }
  } catch {}
  return null;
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

// ============================================================================
// REFERRALS (Bring a friend, get a token)
// ============================================================================
export interface ReferralRecord {
  id?: string;
  referrer_code: string;
  referrer_user_id?: string;
  referrer_email?: string;
  referred_email: string;
  tokens_awarded: number;
  status: string;
  created_at?: string;
}

const LS_REFERRALS = 'towncrier_referrals_db';

export async function recordReferral(
  referrerCode: string,
  referredEmail: string,
  referrerUserId?: string
): Promise<{ success: boolean; tokensAwarded: number }> {
  const normCode = referrerCode.toUpperCase().trim();
  const normReferredEmail = referredEmail.toLowerCase().trim();

  const record: ReferralRecord = {
    id: `ref_${Date.now()}`,
    referrer_code: normCode,
    referred_email: normReferredEmail,
    referrer_user_id: referrerUserId,
    tokens_awarded: 1,
    status: 'completed',
    created_at: new Date().toISOString(),
  };

  const local = getLocal<ReferralRecord>(LS_REFERRALS);
  saveLocal(LS_REFERRALS, [record, ...local]);

  try {
    await apiRequest('/api/referrals/', {
      method: 'POST',
      body: json({
        referrer_code: record.referrer_code,
        referrer_user_id: record.referrer_user_id ?? null,
        referred_email: record.referred_email,
        tokens_awarded: 1,
        status: 'completed',
      }),
    });
  } catch (e) {
    console.warn('Record referral:', e);
  }

  // Credit +1 token to referrer and send notification email
  try {
    const localUsers = getLocal<any>(LS_REGISTERED_USERS);
    const referrerIdx = localUsers.findIndex(
      (u) =>
        (u.referral_code && u.referral_code.toUpperCase() === normCode) || (referrerUserId && u.id === referrerUserId)
    );

    let referrerEmail = '';
    let referrerName = '';
    let newBalance = 3;

    if (referrerIdx >= 0) {
      const u = localUsers[referrerIdx];
      newBalance = (typeof u.token_balance === 'number' ? u.token_balance : 2) + 1;
      u.token_balance = newBalance;
      u.updated_at = new Date().toISOString();
      saveLocal(LS_REGISTERED_USERS, localUsers);
      referrerEmail = u.email;
      referrerName = u.name;

      if (u.id) {
        updateUserTokenBalanceInDb(u.id, newBalance).catch(() => {});
      }
    }

    // If referrer not in local cache, look the code up on the server
    if (!referrerEmail) {
      const matches = await apiRequest<any[]>(`/api/profiles/?referral_code=${segment(normCode)}`).catch(() => []);
      const prof = matches.length === 1 ? matches[0] : null;

      if (prof) {
        referrerEmail = prof.email;
        referrerName = prof.name;
        newBalance = (typeof prof.token_balance === 'number' ? prof.token_balance : 2) + 1;
        updateUserTokenBalanceInDb(prof.id, newBalance).catch(() => {});
      }
    }

    if (referrerEmail) {
      const { sendReferralRewardEmail } = await import('./email');
      sendReferralRewardEmail({
        referrerEmail,
        referrerName,
        referredEmail: normReferredEmail,
        tokensAwarded: 1,
        totalTokens: newBalance,
        referralCode: normCode,
      }).catch((err) => console.warn('Referral reward email warning:', err));
    }
  } catch (err) {
    console.warn('Referral reward processing error:', err);
  }

  return { success: true, tokensAwarded: 1 };
}

// ============================================================================
// LIVE STORY RESOLUTION (Community + Static Stories by slug)
// ============================================================================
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
