import { useEffect, useMemo, useState } from 'react';
import { ApiError, apiRequest, userMessage } from '../lib/api';
import { Navigate, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import {
  AlertCircleIcon,
  ArchiveIcon,
  ArrowDownToLineIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  CoinsIcon,
  CopyIcon,
  CornerDownLeftIcon,
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  FileTextIcon,
  FilterIcon,
  GlobeIcon,
  HeartHandshakeIcon,
  InboxIcon,
  Loader2Icon,
  LockIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareIcon,
  MoreVerticalIcon,
  NewspaperIcon,
  PenToolIcon,
  PlusIcon,
  RefreshCwIcon,
  ReplyIcon,
  SearchIcon,
  SendIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  Trash2Icon,
  UserCheckIcon,
  UsersIcon,
  XCircleIcon,
  XIcon,
} from 'lucide-react';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { SendMessageModal } from '../components/admin/SendMessageModal';
import {
  sendBillingActionEmail,
  buildStoryLaunchNewsletter,
  sendStoryPublishedEmail,
  type StoryNewsletter,
} from '../lib/email';
import { Story, StoryStatus } from '../types/story';
import { ALL_SOUNDSCAPES, SoundscapeId, getRandomSoundscape } from '../utils/soundscapes';
import { MediaUploadButton } from '../components/admin/MediaUploadButton';
import { TemplateStoryEditor } from '../components/story/TemplateStoryEditor';
import { startStoryJob, StoryJobInput, waitForStoryJob } from '../lib/storyJobs';
import {
  addCustomStory,
  deleteCustomStory,
  getAllStories,
  stories as builtInStories,
  updateStoryStatus as updateStoryStatusLocal,
} from '../data/stories';
import {
  AdminUser,
  DonationRecord,
  StoryRequestRecord,
  Subscriber,
  UserStoryRecord,
  InboxMessage,
  InboxMessageType,
  InboxStatus,
  addAdmin,
  resendAdminInvite,
  deleteUserStoryFromDb,
  getAdmins,
  getDonations,
  getStoryRequests,
  getSubscribers,
  getUserStoriesFromDb,
  getInboxMessages,
  setInboxStatus,
  setInboxStarred,
  appendInboxReply,
  deleteInboxMessage,
  subscribeToInbox,
  removeAdmin,
  updateAdminRole,
  AdminRole,
  setUserStoryStatusInDb,
  updateStoryStatus,
  updateDonationStatus,
  getOutboxEmails,
  deleteOutboxEmail,
  OutboxEmailRecord,
  getAllUsersForAdmin,
  updateUserTokenBalanceInDb,
  updateSubscriberStatus,
  AdminUserProfile,
  cleanEmailSnippet,
  parseEmailReply,
  clearAllInboxMessages,
  clearAllOutboxEmails,
  syncEditorialStoryToDb,
  hydrateEditorialStoriesFromDb,
  saveUserStoryToDb,
  getLiveStoryAndScript,
} from '../lib/data';

type TabKey = 'stories' | 'user_stories' | 'users' | 'newsletter' | 'requests' | 'donations' | 'admin' | 'inbox' | 'outbox';

export function AdminDashboard() {
  const { user, adminRole, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-ink flex items-center justify-center text-canvas/60 text-sm">Loading…</div>;
  }
  if (!user || !adminRole) {
    return <Navigate to="/admin/login" replace />;
  }
  return <AdminConsole adminEmail={user.email} adminName={user.name} adminRole={adminRole} />;
}

function AdminConsole({ adminEmail, adminName, adminRole }: { adminEmail: string; adminName: string; adminRole: AdminRole }) {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  // Command-K Search Modal state
  const [showCommandModal, setShowCommandModal] = useState<boolean>(false);
  const [cmdQuery, setCmdQuery] = useState<string>('');

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandModal((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab') as TabKey | null;
  const [activeTab, setActiveTab] = useState<TabKey>(() => urlTab || 'newsletter');

  useEffect(() => {
    if (urlTab && urlTab !== activeTab) {
      setActiveTab(urlTab);
    }
  }, [urlTab]);

  const switchTab = (tab: TabKey) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [requests, setRequests] = useState<StoryRequestRecord[]>([]);
  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [outboxList, setOutboxList] = useState<OutboxEmailRecord[]>([]);
  const [outboxLoading, setOutboxLoading] = useState<boolean>(false);
  const [selectedOutboxEmail, setSelectedOutboxEmail] = useState<OutboxEmailRecord | null>(null);
  const [outboxCategoryFilter, setOutboxCategoryFilter] = useState<string>('all');
  const [storiesList, setStoriesList] = useState<Story[]>(() => getAllStories());
  const [storyStatusFilter, setStoryStatusFilter] = useState<'all' | StoryStatus>('all');
  
  // Community User Stories state
  const [userStories, setUserStories] = useState<UserStoryRecord[]>([]);
  const [userStoryFilter, setUserStoryFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [userStoryActionLoading, setUserStoryActionLoading] = useState<string | null>(null);

  // Story management modals state
  const [showAddStoryModal, setShowAddStoryModal] = useState<boolean>(false);
  const [openStoryMenuSlug, setOpenStoryMenuSlug] = useState<string | null>(null);
  const [publishConfirmStory, setPublishConfirmStory] = useState<Story | null>(null);
  const [broadcastNewsletterOnPublish, setBroadcastNewsletterOnPublish] = useState<boolean>(true);
  const [isPublishingLiveStory, setIsPublishingLiveStory] = useState<boolean>(false);
  const [publishFeedbackMsg, setPublishFeedbackMsg] = useState<string | null>(null);
  const [deleteConfirmStory, setDeleteConfirmStory] = useState<Story | null>(null);
  const [regenerateConfirm, setRegenerateConfirm] = useState<{ title: string; run: () => void } | null>(null);

  // Story Studio In-Place Editor state
  const [studioEditorStory, setStudioEditorStory] = useState<Story | null>(null);
  const [isSynthesizingRequest, setIsSynthesizingRequest] = useState<string | null>(null);
  const [isSynthesizingEditorialSlug, setIsSynthesizingEditorialSlug] = useState<string | null>(null);
  const [stTitle, setStTitle] = useState<string>('');
  const [stSlug, setStSlug] = useState<string>('');
  const [stHook, setStHook] = useState<string>('');
  const [stSummary, setStSummary] = useState<string>('');
  const [stPeriod, setStPeriod] = useState<string>('Present Day');
  const [stYear, setStYear] = useState<number>(2026);
  const [stCategory, setStCategory] = useState<string>('History, Culture');
  const [stRegion, setStRegion] = useState<string>('Nigeria');
  const [stImage, setStImage] = useState<string>('');
  const [stUploading, setStUploading] = useState(false);
  const [stStatus, setStStatus] = useState<StoryStatus>('draft');
  const [stReadMinutes, setStReadMinutes] = useState<number>(15);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  // Admin management states
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>('admin');
  const [adminActionLoading, setAdminActionLoading] = useState(false);
  const [adminFeedback, setAdminFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const currentAdminObj = admins.find((a) => a.email.toLowerCase() === adminEmail.toLowerCase());
  const isSuperAdmin = adminRole === 'super_admin';

  // Send Message Modal state
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalRecipient, setModalRecipient] = useState<string>('');
  const [modalCategory, setModalCategory] = useState<
    'all' | 'newsletter' | 'story_request' | 'donation' | 'users' | 'community_stories' | 'inbox_reply'
  >('all');
  const [subscriberStatusFilter, setSubscriberStatusFilter] = useState<'all' | 'active' | 'inactive' | 'unsubscribed'>('all');
  const [subscriberSearchQuery, setSubscriberSearchQuery] = useState<string>('');
  const [subscriberSortBy, setSubscriberSortBy] = useState<'newest' | 'oldest' | 'email'>('newest');

  // Inbox & Reader Correspondence state
  const [inboxMessages, setInboxMessages] = useState<InboxMessage[]>([]);
  const [selectedInboxId, setSelectedInboxId] = useState<string | null>(null);
  const [inboxFilter, setInboxFilter] = useState<'all' | 'unread' | 'email_reply' | 'direct_message' | 'starred'>('all');
  const [inboxSearch, setInboxSearch] = useState<string>('');
  const [replyModalOpen, setReplyModalOpen] = useState<boolean>(false);
  const [replyTargetMessage, setReplyTargetMessage] = useState<InboxMessage | null>(null);
  const [inboxActionLoading, setInboxActionLoading] = useState<string | null>(null);
  const [deleteConfirmInbox, setDeleteConfirmInbox] = useState<InboxMessage | null>(null);
  const [dbCopySuccess, setDbCopySuccess] = useState<boolean>(false);
  const [isInsertingTestMsg, setIsInsertingTestMsg] = useState<boolean>(false);
  const [showQuotedHistory, setShowQuotedHistory] = useState<boolean>(false);

  // Registered Users & Referrals State
  const [adminUsers, setAdminUsers] = useState<AdminUserProfile[]>([]);
  const [userSearchQuery, setUserSearchQuery] = useState<string>('');
  const [userFilterStatus, setUserFilterStatus] = useState<'all' | 'active' | 'new' | 'inactive' | 'top_referrers'>('all');
  const [userSortBy, setUserSortBy] = useState<'newest' | 'referrals' | 'tokens' | 'stories'>('newest');
  const [selectedUserForDetail, setSelectedUserForDetail] = useState<AdminUserProfile | null>(null);
  const [selectedSubscriberForDetail, setSelectedSubscriberForDetail] = useState<Subscriber | null>(null);
  const [selectedDonationForDetail, setSelectedDonationForDetail] = useState<DonationRecord | null>(null);
  const [selectedAdminForDetail, setSelectedAdminForDetail] = useState<AdminUser | null>(null);
  const [selectedRequestForDetail, setSelectedRequestForDetail] = useState<StoryRequestRecord | null>(null);
  const [tokenAdjustUser, setTokenAdjustUser] = useState<AdminUserProfile | null>(null);
  const [tokenDelta, setTokenDelta] = useState<number>(1);
  const [tokenAdjustLoading, setTokenAdjustLoading] = useState<boolean>(false);

  // Unified Action Confirmation Modal State
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    description: React.ReactNode;
    confirmLabel: string;
    confirmVariant?: 'danger' | 'warning' | 'primary';
    onConfirm: () => Promise<void> | void;
  } | null>(null);
  const [confirmDialogLoading, setConfirmDialogLoading] = useState<boolean>(false);

  // Table row option menu state
  const [openRowActionMenuId, setOpenRowActionMenuId] = useState<string | null>(null);

  useEffect(() => {
    const handleCloseAnyMenu = () => setOpenRowActionMenuId(null);
    window.addEventListener('click', handleCloseAnyMenu);
    return () => window.removeEventListener('click', handleCloseAnyMenu);
  }, []);

  // null means "keep what is on screen".
  const failedList = (what: string) => {
    showError(`We couldn't load ${what}. Reload the page to try again.`);
    return null;
  };

  // Load initial data
  const loadData = async () => {
    setIsLoading(true);
    try {
      await hydrateEditorialStoriesFromDb();
      const [subs, reqs, dons, adms, uStories, inboxes, usersList, outboxRes] = await Promise.all([
        getSubscribers(),
        getStoryRequests(),
        getDonations(),
        getAdmins(),
        getUserStoriesFromDb(),
        getInboxMessages().catch(() => failedList('the inbox')),
        getAllUsersForAdmin(),
        getOutboxEmails().catch(() => failedList('the sent emails')),
      ]);
      setSubscribers(subs);
      setRequests(reqs);
      setDonations(dons);
      setAdmins(adms);
      setUserStories(uStories);
      setStoriesList(getAllStories());
      if (inboxes) setInboxMessages(inboxes);
      setAdminUsers(usersList);
      if (outboxRes) setOutboxList(outboxRes);
      if (!inboxes) return;
      if (inboxes.length > 0) {
        if (!selectedInboxId || !inboxes.some((m) => m.id === selectedInboxId)) {
          setSelectedInboxId(inboxes[0].id);
        }
      } else {
        setSelectedInboxId(null);
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'outbox') {
      getOutboxEmails().then(setOutboxList).catch(() => failedList('the sent emails'));
    }
  }, [activeTab]);

  useEffect(() => {
    loadData();
  }, []);

  // Realtime subscription for incoming reader dispatches & replies
  useEffect(() => {
    const unsub = subscribeToInbox(setInboxMessages);
    return () => unsub();
  }, []);

  // Inbox computed counters
  const unreadInboxCount = useMemo(
    () => inboxMessages.filter((m) => m.status === 'unread').length,
    [inboxMessages]
  );
  const emailRepliesCount = useMemo(
    () => inboxMessages.filter((m) => m.message_type === 'email_reply').length,
    [inboxMessages]
  );
  const directMessagesCount = useMemo(
    () => inboxMessages.filter((m) => m.message_type === 'direct_message').length,
    [inboxMessages]
  );
  const starredInboxCount = useMemo(
    () => inboxMessages.filter((m) => m.starred).length,
    [inboxMessages]
  );

  // Filtered inbox messages
  const filteredInboxMessages = useMemo(() => {
    return inboxMessages.filter((msg) => {
      if (inboxFilter === 'unread' && msg.status !== 'unread') return false;
      if (inboxFilter === 'starred' && !msg.starred) return false;
      if (inboxFilter === 'email_reply' && msg.message_type !== 'email_reply') return false;
      if (inboxFilter === 'direct_message' && msg.message_type !== 'direct_message') return false;
      

      if (inboxSearch.trim()) {
        const q = inboxSearch.toLowerCase();
        const matchName = msg.sender_name?.toLowerCase().includes(q);
        const matchEmail = msg.sender_email.toLowerCase().includes(q);
        const matchSubject = msg.subject?.toLowerCase().includes(q);
        const matchContent = msg.content?.toLowerCase().includes(q);
        const matchContext = msg.source_context?.toLowerCase().includes(q);
        return matchName || matchEmail || matchSubject || matchContent || matchContext;
      }
      return true;
    });
  }, [inboxMessages, inboxFilter, inboxSearch]);

  const selectedInboxMessage = useMemo(() => {
    if (!selectedInboxId) return filteredInboxMessages[0] || null;
    return inboxMessages.find((m) => m.id === selectedInboxId) || null;
  }, [inboxMessages, selectedInboxId, filteredInboxMessages]);

  // Filtered & Sorted Admin Users
  const filteredAdminUsers = useMemo(() => {
    let list = [...adminUsers];

    if (userFilterStatus === 'active') {
      list = list.filter((u) => u.status === 'active');
    } else if (userFilterStatus === 'new') {
      list = list.filter((u) => u.status === 'new');
    } else if (userFilterStatus === 'inactive') {
      list = list.filter((u) => u.status === 'inactive');
    } else if (userFilterStatus === 'top_referrers') {
      list = list.filter((u) => u.referrals_count > 0);
    }

    if (userSearchQuery.trim()) {
      const q = userSearchQuery.trim().toLowerCase();
      list = list.filter(
        (u) =>
          (u.name && u.name.toLowerCase().includes(q)) ||
          (u.email && u.email.toLowerCase().includes(q)) ||
          (u.referral_code && u.referral_code.toLowerCase().includes(q)) ||
          (u.id && u.id.toLowerCase().includes(q))
      );
    }

    if (userSortBy === 'referrals') {
      list.sort((a, b) => b.referrals_count - a.referrals_count);
    } else if (userSortBy === 'tokens') {
      list.sort((a, b) => b.token_balance - a.token_balance);
    } else if (userSortBy === 'stories') {
      list.sort((a, b) => b.stories_count - a.stories_count);
    } else {
      list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    return list;
  }, [adminUsers, userFilterStatus, userSearchQuery, userSortBy]);

  const formatLastActive = (dateStr?: string) => {
    if (!dateStr) return 'Active recently';
    try {
      const diffMs = Date.now() - new Date(dateStr).getTime();
      const mins = Math.floor(diffMs / (60 * 1000));
      if (mins < 5) return 'Active just now';
      if (mins < 60) return `Active ${mins}m ago`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `Active ${hrs}h ago`;
      const days = Math.floor(hrs / 24);
      if (days === 1) return 'Active yesterday';
      if (days < 7) return `Active ${days}d ago`;
      return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    } catch {
      return 'Active recently';
    }
  };

  // A scrolling table clips its row menus, so make room below while one is open.
  const tableScroll = `overflow-x-auto ${openRowActionMenuId ? 'pb-56' : ''}`;

  // The toast shows a copyFeedback sentence starting "We couldn't" in red.
  const showError = (message: string) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 5000);
  };

  const handleAdjustTokens = async (userId: string, newBalance: number) => {
    setTokenAdjustLoading(true);
    try {
      const targetUser = adminUsers.find((u) => u.id === userId) || tokenAdjustUser;
      const ok = await updateUserTokenBalanceInDb(userId, newBalance);
      if (ok) {
        setAdminUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, token_balance: newBalance } : u))
        );
        if (selectedUserForDetail && selectedUserForDetail.id === userId) {
          setSelectedUserForDetail((prev) => (prev ? { ...prev, token_balance: newBalance } : null));
        }
      } else {
        showError("We couldn't change that token balance. Nothing was changed.");
      }
    } finally {
      setTokenAdjustLoading(false);
      setTokenAdjustUser(null);
    }
  };

  // Story Studio Handlers
  const handleOpenStoryInStudio = async (storyToOpen: Story) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('tab', activeTab);
      next.set('studio', storyToOpen.slug);
      return next;
    }, { replace: true });

    if ((storyToOpen as any).aiStoryData && (storyToOpen as any).templatePlan) {
      setStudioEditorStory(storyToOpen);
      return;
    }

    // Check if there is an existing saved editor draft for this slug
    try {
      const savedRaw = localStorage.getItem(`towncrier_preview_draft_${storyToOpen.slug}`);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw);
        if (parsed?.aiStoryData && parsed?.templatePlan) {
          const merged: Story = {
            ...storyToOpen,
            ...parsed,
            aiStoryData: parsed.aiStoryData,
            templatePlan: parsed.templatePlan,
          };
          setStudioEditorStory(merged);
          return;
        }
      }
    } catch {}

    // A published story keeps exactly what it has: nothing is invented to fill the editor (M10).
    if (storyToOpen.status === 'published') {
      const chapters = (storyToOpen.chapters || [])
        .filter((c: any) => c && typeof c === 'object' && c.body)
        .map((c: any) => ({ title: c.title || '', body: c.body, image: c.image || '' }));
      const updated: Story = {
        ...storyToOpen,
        soundscape: storyToOpen.soundscape || getRandomSoundscape(storyToOpen.title).id,
      };
      (updated as any).aiStoryData = {
        id: storyToOpen.slug,
        prompt: storyToOpen.title,
        title: storyToOpen.title,
        hook: storyToOpen.hook || '',
        summary: storyToOpen.summary || '',
        period: storyToOpen.period || '',
        year: storyToOpen.year ? String(storyToOpen.year) : '',
        image: storyToOpen.image || '',
        imageAlt: storyToOpen.imageAlt || storyToOpen.title,
        readMinutes: storyToOpen.readMinutes,
        soundscape: updated.soundscape,
        chapters,
        photos: storyToOpen.image ? [{ src: storyToOpen.image, caption: storyToOpen.imageAlt || storyToOpen.title }] : [],
        body: [storyToOpen.summary].filter(Boolean),
      };
      (updated as any).templatePlan = {};
      setStudioEditorStory(updated);
      return;
    }

    await buildEditorialDraft(storyToOpen.slug, {
      topic: storyToOpen.title,
      era: storyToOpen.period || '',
      region: storyToOpen.region === 'Global' ? 'Global' : 'Nigeria',
      target_slug: storyToOpen.slug,
    });
  };

  /** Writes an editorial story on the server (real research and credited photos only), then opens it in the editor. */
  const buildEditorialDraft = async (busySlug: string, input: StoryJobInput, onBusy = setIsSynthesizingEditorialSlug) => {
    const fail = (message: string) => {
      setCopyFeedback(message);
      setTimeout(() => setCopyFeedback(null), 6000);
    };
    onBusy(busySlug);
    try {
      const job = await startStoryJob({ ...input, editorial: true });
      const finished = await waitForStoryJob(job.id, () => {});
      if (finished?.status !== 'succeeded' || !finished.story_slug) {
        fail(`We couldn't build that draft. ${finished?.failure_reason || ''}`.trim());
        return;
      }
      const { story: written } = await getLiveStoryAndScript(finished.story_slug);
      if (!written?.aiStoryData) {
        fail("We couldn't open the new draft. Reload the page to see it.");
        return;
      }
      setStoriesList((prev) =>
        prev.some((s) => s.slug === written.slug) ? prev.map((s) => (s.slug === written.slug ? written : s)) : [written, ...prev]
      );
      addCustomStory(written);
      setStudioEditorStory(written);
    } catch (err) {
      fail(userMessage(err, "We couldn't build that draft. Please try again."));
    } finally {
      onBusy(null);
    }
  };

  // Automatically restore studio editor if `studio` query parameter is in URL (e.g. Back from Live Preview)
  useEffect(() => {
    const studioSlug = searchParams.get('studio');
    if (studioSlug && (!studioEditorStory || studioEditorStory.slug !== studioSlug)) {
      const match =
        storiesList.find((s) => s.slug === studioSlug) ||
        getAllStories().find((s) => s.slug === studioSlug) ||
        userStories.find((us) => us.slug === studioSlug);

      if (match) {
        if ('author_name' in match || !('categories' in match)) {
          const us = match as any;
          const communityStory: Story = {
            slug: us.slug,
            title: us.title,
            summary: us.story_data?.summary || us.summary || '',
            hook: us.story_data?.hook || us.hook || '',
            period: us.story_data?.period || us.period || 'Contemporary',
            year: us.year || 2026,
            readMinutes: us.readMinutes || 5,
            image: us.cover_image || us.image || '/images/stories/admin-placeholder.jpg',
            imageAlt: us.title,
            region: 'Nigeria',
            categories: ['Culture', 'History'],
            status: us.status === 'published' ? 'published' : 'draft',
            soundscape: 'night-crowd',
            formats: ['narrative', 'audio'],
            theme: {
              bg: '#0a0d16',
              fg: '#ffffff',
              accent: '#3b82f6',
              muted: '#94a3b8',
              surface: '#111827',
              onAccent: '#ffffff',
            },
            chapters: [],
            isUserStory: true,
            authorId: us.author_id,
            authorName: us.author_name,
          };
          handleOpenStoryInStudio(communityStory);
        } else {
          handleOpenStoryInStudio(match as Story);
        }
      }
    }
  }, [searchParams, storiesList, userStories, studioEditorStory]);

  const handleRegenerateEditorialStory = (storyToRegenerate: Story) =>
    buildEditorialDraft(storyToRegenerate.slug, {
      topic: storyToRegenerate.title,
      era: storyToRegenerate.period || '',
      region: storyToRegenerate.region === 'Global' ? 'Global' : 'Nigeria',
      target_slug: storyToRegenerate.slug,
    });

  // The draft built for a request carries the request's id.
  const draftForRequest = (req: StoryRequestRecord) => storiesList.find((s) => (s as any).requestId === req.id);

  const buildRequestDraft = (req: StoryRequestRecord, targetSlug?: string) =>
    buildEditorialDraft(
      req.id,
      {
        topic: req.topic,
        region: req.category === 'Global' ? 'Global' : 'Nigeria',
        story_request_id: req.id,
        ...(targetSlug && { target_slug: targetSlug }),
      },
      setIsSynthesizingRequest
    );

  const handleDraftRequestInStudio = (req: StoryRequestRecord) => {
    const existing = draftForRequest(req);
    return existing ? handleOpenStoryInStudio(existing) : buildRequestDraft(req);
  };

  const handleSaveDraftFromStudio = (updated: Story) => {
    setStoriesList((prev) => prev.map((s) => (s.slug === updated.slug ? updated : s)));
    addCustomStory(updated);
  };

  /** The one way an editorial story is published: save it, then publish (and queue its newsletter once). */
  const publishEditorialStory = async (story: Story, newsletter?: StoryNewsletter): Promise<boolean> => {
    if (!(await syncEditorialStoryToDb(story, 'published'))) return false;
    return setUserStoryStatusInDb(story.slug, 'published', newsletter);
  };

  const handlePublishFromStudio = async (publishedStory: Story, newsletter?: StoryNewsletter): Promise<boolean> => {
    const updated = { ...publishedStory, status: 'published' as const, draft: false };
    if (!(await publishEditorialStory(updated, newsletter))) return false;
    setStoriesList((prev) => {
      const exists = prev.some((s) => s.slug === updated.slug);
      if (exists) {
        return prev.map((s) => (s.slug === updated.slug ? updated : s));
      }
      return [updated, ...prev];
    });

    addCustomStory(updated);
    updateStoryStatusLocal(updated.slug, 'published');
    await updateStoryStatus(updated.slug, 'Published');

    const reqId = (publishedStory as any).requestId;
    if (reqId) {
      await handleStatusChange(reqId, 'Published');
    }

    setStudioEditorStory(updated);
    return true;
  };

  // Inbox Action Handlers
  const undoInboxChange = (id: string, previous: Partial<InboxMessage>) => {
    setInboxMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...previous } : m)));
    showError("We couldn't save that change. Please try again.");
  };

  const handleSelectMessage = async (msg: InboxMessage) => {
    setSelectedInboxId(msg.id);
    if (msg.status === 'unread') {
      setInboxMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m))
      );
      if (!(await setInboxStatus(msg.id, 'read'))) undoInboxChange(msg.id, { status: 'unread' });
    }
  };

  const handleToggleStar = async (msgId: string, currentStarred: boolean, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const nextVal = !currentStarred;
    setInboxMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, starred: nextVal } : m))
    );
    if (!(await setInboxStarred(msgId, nextVal))) undoInboxChange(msgId, { starred: currentStarred });
  };

  const handleToggleStatus = async (msgId: string, nextStatus: InboxStatus, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const previous = inboxMessages.find((m) => m.id === msgId)?.status;
    setInboxMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, status: nextStatus } : m))
    );
    if (!(await setInboxStatus(msgId, nextStatus))) undoInboxChange(msgId, { status: previous });
  };

  const handleDeleteInbox = async (msgId: string) => {
    setInboxActionLoading(msgId);
    try {
      const ok = await deleteInboxMessage(msgId);
      if (ok) {
        setInboxMessages((prev) => prev.filter((m) => m.id !== msgId));
        if (selectedInboxId === msgId) {
          const remaining = inboxMessages.filter((m) => m.id !== msgId);
          setSelectedInboxId(remaining[0]?.id || null);
        }
      } else {
        showError("We couldn't delete that message. Please try again.");
      }
    } finally {
      setInboxActionLoading(null);
      setDeleteConfirmInbox(null);
    }
  };

  const handleOpenReply = (msg: InboxMessage) => {
    setReplyTargetMessage(msg);
    setReplyModalOpen(true);
  };


  // Admin management handlers
  const handleAddAdmin = async () => {
    if (!newAdminEmail.trim()) {
      setAdminFeedback({ type: 'error', msg: 'Please enter an email address.' });
      return;
    }
    setAdminActionLoading(true);
    setAdminFeedback(null);
    try {
      const res = await addAdmin(newAdminEmail, newAdminName, newAdminRole);
      if (res.success && res.admin) {
        setAdmins((prev) => [...prev, res.admin!]);
        setNewAdminEmail('');
        setNewAdminName('');
        setNewAdminRole('admin');
        setShowAddAdmin(false);
        setAdminFeedback({ type: 'success', msg: `${res.admin.email} added as ${res.admin.role === 'super_admin' ? 'a super admin' : 'an admin'}. ${res.admin.invite_status ? 'An invite link was emailed to them.' : 'They already have an account, so they were emailed to sign in.'}` });
      } else {
        setAdminFeedback({ type: 'error', msg: res.error || "We couldn't add that admin. Please try again." });
      }
    } catch (e: any) {
      setAdminFeedback({ type: 'error', msg: userMessage(e, "We couldn't add that admin. Please try again.") });
    } finally {
      setAdminActionLoading(false);
    }
  };

  const handleResendInvite = async (admin: AdminUser) => {
    setAdminActionLoading(true);
    setAdminFeedback(null);
    try {
      const updated = await resendAdminInvite(admin.id);
      setAdmins((prev) => prev.map((a) => (a.id === admin.id ? updated : a)));
      setAdminFeedback({ type: 'success', msg: updated.invite_status ? `A new invite link was emailed to ${admin.email}. The old link no longer works.` : `${admin.email} already has an account, so they were emailed to sign in.` });
    } catch (e: any) {
      setAdminFeedback({ type: 'error', msg: userMessage(e, "We couldn't send that invite. Please try again.") });
    } finally {
      setAdminActionLoading(false);
    }
  };

  const handleToggleAdminRole = async (admin: AdminUser) => {
    if (admin.email.toLowerCase() === adminEmail.toLowerCase() && admin.role === 'super_admin') {
      setAdminFeedback({ type: 'error', msg: "You can't remove super admin access from your own account." });
      return;
    }
    const nextRole: AdminRole = admin.role === 'super_admin' ? 'admin' : 'super_admin';
    setAdminActionLoading(true);
    setAdminFeedback(null);
    try {
      const ok = await updateAdminRole(admin.id, nextRole);
      if (ok) {
        setAdmins((prev) => prev.map((a) => (a.id === admin.id ? { ...a, role: nextRole } : a)));
        setAdminFeedback({
          type: 'success',
          msg: `${admin.email} is now ${nextRole === 'super_admin' ? 'a super admin' : 'an admin'}.`,
        });
      } else {
        setAdminFeedback({ type: 'error', msg: "We couldn't change this admin's role. Please try again." });
      }
    } catch (e: any) {
      setAdminFeedback({ type: 'error', msg: userMessage(e, "We couldn't change this admin's role. Please try again.") });
    } finally {
      setAdminActionLoading(false);
    }
  };

  const handleRemoveAdmin = async (admin: AdminUser) => {
    if (admin.email.toLowerCase() === adminEmail.toLowerCase()) {
      setAdminFeedback({ type: 'error', msg: "You can't remove your own admin account." });
      return;
    }
    if (admin.role === 'super_admin' && !isSuperAdmin) {
      setAdminFeedback({ type: 'error', msg: 'Only a super admin can remove another super admin.' });
      return;
    }
    setAdminActionLoading(true);
    setAdminFeedback(null);
    try {
      const res = await removeAdmin(admin.id);
      if (res.success) {
        setAdmins((prev) => prev.filter((a) => a.id !== admin.id));
        setAdminFeedback({ type: 'success', msg: `Admin ${admin.email} removed.` });
      } else {
        setAdminFeedback({ type: 'error', msg: res.error || "We couldn't remove that admin. Please try again." });
      }
    } catch (e: any) {
      setAdminFeedback({ type: 'error', msg: userMessage(e, "We couldn't remove that admin. Please try again.") });
    } finally {
      setAdminActionLoading(false);
    }
  };

  const handleLogout = () => {
    setConfirmDialog({
      title: 'Log out?',
      description: "You'll need to sign in again to get back to the admin console.",
      confirmLabel: 'Log Out',
      confirmVariant: 'danger',
      onConfirm: async () => {
        await signOut();
        navigate('/admin/login');
      },
    });
  };

  const formatAdminSender = (name?: string): string => {
    if (!name || name === 'Towncrier Editorial' || name === 'Admin') {
      const activeFirst = adminName || currentAdminObj?.name || (adminEmail ? adminEmail.split('@')[0] : 'Babatise');
      const cleanFirst = activeFirst.split(' ')[0].replace(/[^a-zA-Z]/g, '');
      return cleanFirst ? cleanFirst.charAt(0).toUpperCase() + cleanFirst.slice(1).toLowerCase() : 'Babatise';
    }
    const clean = name.includes('@') ? name.split('@')[0] : name;
    const first = clean.trim().split(' ')[0].replace(/[^a-zA-Z]/g, '');
    return first ? first.charAt(0).toUpperCase() + first.slice(1).toLowerCase() : 'Babatise';
  };

  const resolveOutboxSenderInfo = (item: OutboxEmailRecord): { isAutomated: boolean; label: string } => {
    const rawName = (item.admin_name || '').trim();
    if (rawName.startsWith('Automated')) {
      return { isAutomated: true, label: rawName };
    }

    const tpl = (item.template_id || '').toLowerCase();
    const cat = (item.category || '').toLowerCase();

    // If explicitly named after a real admin (not generic placeholder), treat as manual admin dispatch
    const isGenericSender = !rawName || rawName === 'Towncrier Editorial' || rawName === 'Admin';
    if (isGenericSender) {
      if (tpl.includes('billing-refund_request')) return { isAutomated: true, label: 'Automated · Request Refund' };
      if (tpl.includes('billing-refund_tokens')) return { isAutomated: true, label: 'Automated · Token Refund' };
      if (tpl.includes('billing-refund_donation')) return { isAutomated: true, label: 'Automated · Support Refund' };
      if (tpl.includes('billing-cancel_subscription')) return { isAutomated: true, label: 'Automated · Sub Cancelled' };
      if (cat === 'verification' || tpl.includes('verification')) return { isAutomated: true, label: 'Automated · Account Verification' };
      if (cat === 'welcome' || tpl.includes('welcome')) return { isAutomated: true, label: 'Automated · Sign Up Welcome' };
      if (cat === 'studio' || tpl.includes('ai-studio')) return { isAutomated: true, label: 'Automated · Story Generated' };
      if (cat === 'thank_you' || tpl.includes('donation')) return { isAutomated: true, label: 'Automated · Support Page' };
      if (cat === 'receipt' || tpl.includes('token-receipt')) return { isAutomated: true, label: 'Automated · Token Purchase' };
      if (cat === 'request' || tpl.includes('story-in-the-drum')) return { isAutomated: true, label: 'Automated · Story Request' };
      if (cat === 'community' || tpl.includes('you-asked')) return { isAutomated: true, label: 'Automated · Request Published' };
      if (cat === 'referral' || tpl.includes('referral') || tpl.includes('bring-a-friend')) return { isAutomated: true, label: 'Automated · Referral Reward' };
      if (tpl.includes('admin-invite')) return { isAutomated: true, label: 'Automated · Admin Invite' };
    }

    return { isAutomated: false, label: formatAdminSender(rawName) };
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopyFeedback(email);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const handleStatusChange = async (id: string, newStatus: StoryRequestRecord['status']) => {
    await updateStoryStatus(id, newStatus);
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  // KPIs
  const keptDonations = useMemo(() => donations.filter((d) => d.status === 'completed'), [donations]);
  const totalDonationSum = useMemo(
    () => keptDonations.reduce((sum, d) => sum + (Number(d.amount) || 0), 0),
    [keptDonations]
  );

  const pendingRequestsCount = useMemo(
    () => requests.filter((r) => r.status === 'Requested').length,
    [requests]
  );

  // Filtered subscribers
  const filteredSubscribers = useMemo(() => {
    let list = subscribers;
    if (subscriberStatusFilter !== 'all') {
      if (subscriberStatusFilter === 'active') {
        list = list.filter((s) => s.status === 'active' || !s.status);
      } else {
        list = list.filter((s) => s.status === subscriberStatusFilter);
      }
    }
    const q = (subscriberSearchQuery || searchQuery).trim().toLowerCase();
    if (q) {
      list = list.filter((s) => s.email.toLowerCase().includes(q));
    }
    list = [...list].sort((a, b) => {
      if (subscriberSortBy === 'newest') {
        return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
      }
      if (subscriberSortBy === 'oldest') {
        return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime();
      }
      if (subscriberSortBy === 'email') {
        return a.email.localeCompare(b.email);
      }
      return 0;
    });
    return list;
  }, [subscribers, subscriberStatusFilter, subscriberSearchQuery, searchQuery, subscriberSortBy]);

  const handleToggleSubscriberStatus = async (
    email: string,
    currentStatus: 'active' | 'inactive' | 'unsubscribed' | string
  ) => {
    const nextStatus: 'active' | 'inactive' =
      currentStatus === 'inactive' ? 'active' : 'inactive';
    try {
      await updateSubscriberStatus(email, nextStatus);
      setSubscribers((prev) =>
        prev.map((s) =>
          s.email.toLowerCase() === email.toLowerCase() ? { ...s, status: nextStatus } : s
        )
      );
      setAdminFeedback({
        type: 'success',
        msg: `${email} is now ${nextStatus}.${
          nextStatus === 'inactive'
            ? " They won't get newsletters until you reactivate them."
            : ' They will get newsletters again.'
        }`,
      });
      setTimeout(() => setAdminFeedback(null), 4000);
    } catch (e: any) {
      setAdminFeedback({ type: 'error', msg: `We couldn't update ${email}. Please try again.` });
    }
  };

  // Story catalog handlers
  const [adminBillingModal, setAdminBillingModal] = useState<{
    type: 'refund_request' | 'refund_donation' | 'cancel_subscription' | 'refund_tokens';
    id: string;
    email: string;
    name?: string;
    amount: number;
    paymentRef?: string;
    topic?: string;
    tokensToDeduct?: number;
    currentTokens?: number;
  } | null>(null);
  const [isProcessingBilling, setIsProcessingBilling] = useState(false);
  const [billingReason, setBillingReason] = useState('');

  const handleConfirmBillingAction = async () => {
    if (!adminBillingModal) return;
    setIsProcessingBilling(true);
    try {
      const actionType = adminBillingModal.type === 'cancel_subscription' ? 'cancel_subscription' : 'refund';

      // A failed refund or cancellation stops here: nothing is marked refunded and no receipt is sent.
      const billing = await apiRequest<{ gateway: string }>('/api/payments/billing-actions/', {
        method: 'POST',
        body: JSON.stringify({
          action: actionType,
          reference: adminBillingModal.paymentRef || `TC-${adminBillingModal.id}`,
          amount: adminBillingModal.amount,
          note: billingReason || `Admin action: ${adminBillingModal.type}`,
        }),
      });

      if (billing.gateway !== 'paystack_live') {
        showError("We couldn't reach Paystack, so no money moved. Nothing was changed.");
        return;
      }

      let nextTokenBalance: number | undefined = undefined;
      const deduct = Math.max(0, Number(adminBillingModal.tokensToDeduct || 0));

      if (adminBillingModal.type === 'refund_request') {
        await updateStoryStatus(adminBillingModal.id, 'Refunded');
        setRequests((prev) =>
          prev.map((r) => (r.id === adminBillingModal.id ? { ...r, status: 'Refunded' } : r))
        );
      } else if (adminBillingModal.type === 'refund_donation') {
        await updateDonationStatus(adminBillingModal.id, 'refunded');
        setDonations((prev) =>
          prev.map((d) => (d.id === adminBillingModal.id ? { ...d, status: 'refunded' } : d))
        );
      } else if (adminBillingModal.type === 'cancel_subscription') {
        await updateDonationStatus(adminBillingModal.id, 'cancelled');
        setDonations((prev) =>
          prev.map((d) => (d.id === adminBillingModal.id ? { ...d, status: 'cancelled' } : d))
        );
      } else if (adminBillingModal.type === 'refund_tokens') {
        const current = Number(adminBillingModal.currentTokens || 0);
        nextTokenBalance = Math.max(0, current - deduct);
        await updateUserTokenBalanceInDb(adminBillingModal.id, nextTokenBalance);
        setAdminUsers((prev) =>
          prev.map((u) => (u.id === adminBillingModal.id ? { ...u, token_balance: nextTokenBalance! } : u))
        );
      }

      let emailSentNotice = '';
      const hasValidEmail = Boolean(adminBillingModal.email && adminBillingModal.email.includes('@'));
      if (hasValidEmail) {
        try {
          const emailRes = await sendBillingActionEmail({
            type: adminBillingModal.type,
            email: adminBillingModal.email,
            name: adminBillingModal.name,
            amount: adminBillingModal.amount,
            paymentRef: adminBillingModal.paymentRef || `TC-${adminBillingModal.id.slice(-6).toUpperCase()}`,
            topic: adminBillingModal.topic,
            tokensDeducted: deduct,
            remainingTokens: nextTokenBalance,
            reason: billingReason.trim() || undefined,
          });
          if (emailRes.success) {
            emailSentNotice = `. Receipt emailed to ${adminBillingModal.email}`;
            getOutboxEmails().then(setOutboxList).catch(() => {});
          }
        } catch {
          // Non-blocking if email fails
        }
      }

      if (adminBillingModal.type === 'refund_request') {
        setCopyFeedback(`Request refund of ₦${Number(adminBillingModal.amount).toLocaleString()} recorded${emailSentNotice}.`);
      } else if (adminBillingModal.type === 'refund_donation') {
        setCopyFeedback(`Gift refund of ₦${Number(adminBillingModal.amount).toLocaleString()} recorded${emailSentNotice}.`);
      } else if (adminBillingModal.type === 'cancel_subscription') {
        setCopyFeedback(`Monthly gift marked as cancelled for ${adminBillingModal.email}${emailSentNotice}.`);
      } else if (adminBillingModal.type === 'refund_tokens') {
        setCopyFeedback(`Refund of ₦${Number(adminBillingModal.amount).toLocaleString()} recorded and ${deduct} tokens removed${emailSentNotice}.`);
      }

      setTimeout(() => setCopyFeedback(null), 4000);
      setAdminBillingModal(null);
      setBillingReason('');
    } catch (err) {
      console.error('Billing action error:', err);
      setCopyFeedback(
        err instanceof ApiError && err.status === 502
          ? 'Paystack did not accept that. Nothing was changed and no receipt was sent.'
          : userMessage(err, "We couldn't finish that billing change. Please try again.")
      );
      setTimeout(() => setCopyFeedback(null), 5000);
    } finally {
      setIsProcessingBilling(false);
    }
  };

  const handleConfirmPublishEditorialStory = async () => {
    if (!publishConfirmStory) return;
    setIsPublishingLiveStory(true);
    let previousStatus: StoryStatus = publishConfirmStory.status;
    try {
      const targetStory = publishConfirmStory;
      previousStatus = targetStory.status;
      const updated = updateStoryStatusLocal(targetStory.slug, 'published');
      setStoriesList(updated);
      const publishedTarget = updated.find((s) => s.slug === targetStory.slug) || {
        ...targetStory,
        status: 'published' as const,
      };
      const newsletter = broadcastNewsletterOnPublish
        ? buildStoryLaunchNewsletter({
            storyTitle: targetStory.title,
            storySubtitle: targetStory.hook || targetStory.summary,
            storyDuration: `${targetStory.readMinutes || 3} min`,
            storyChapters: `${targetStory.chapters?.length || 4} chapters`,
            storySlug: targetStory.slug,
            storyImageUrl: targetStory.image,
            drumQuote: (targetStory as any).quote?.text,
          })
        : undefined;
      if (!(await publishEditorialStory(publishedTarget, newsletter))) {
        setStoriesList(updateStoryStatusLocal(targetStory.slug, previousStatus));
        showError(`We couldn't publish "${targetStory.title}". Nothing was emailed. Please try again.`);
        return;
      }

      // If this editorial story originated from a user request, update request status & automatically email requester
      const reqId = (targetStory as any).requestId;
      const reqEmail = (targetStory as any).requesterEmail;
      const reqName = (targetStory as any).requesterName || 'Curious Reader';
      if (reqId) {
        await handleStatusChange(reqId, 'Published');
      }
      if (reqEmail) {
        try {
          await sendStoryPublishedEmail({
            email: reqEmail,
            name: reqName,
            storyTitle: targetStory.title,
            storyLocation: targetStory.region || 'Nigeria',
            storyEra: targetStory.period || String(targetStory.year || '1960'),
            storyDuration: `${targetStory.readMinutes || 3} min`,
            storyChapters: `${targetStory.chapters?.length || 4} chapters`,
            storyImageUrl: targetStory.image,
            storySlug: targetStory.slug,
            requestId: String(reqId).slice(-6).toUpperCase(),
            voterCount: requests.find((r) => r.id === reqId)?.votes,
          });
        } catch (reqMailErr) {
          console.warn('Could not dispatch requester notification email:', reqMailErr);
        }
      }

      setPublishFeedbackMsg(
        newsletter
          ? `"${targetStory.title}" is published. Its newsletter is queued for active subscribers (once per story).`
          : `"${targetStory.title}" is published.`
      );
      setPublishConfirmStory(null);
      setTimeout(() => setPublishFeedbackMsg(null), 6000);
    } catch (err) {
      console.error('Error publishing story live:', err);
      if (publishConfirmStory) setStoriesList(updateStoryStatusLocal(publishConfirmStory.slug, previousStatus));
      showError("We couldn't publish that story. Nothing was emailed. Please try again.");
    } finally {
      setIsPublishingLiveStory(false);
    }
  };

  /** Draft is private; coming soon shows the public teaser. Published stories use the Publish flow. */
  // The stories written into the app's code can't be hidden: the server has no row to switch off yet.
  const builtInSlugs = useMemo(() => new Set(builtInStories.map((s) => s.slug)), []);

  const handleMoveStory = async (story: Story, next: 'draft' | 'in-research') => {
    if (!(await setUserStoryStatusInDb(story.slug, next === 'draft' ? 'draft' : 'coming-soon'))) {
      showError(`We couldn't ${next === 'draft' ? 'move' : 'announce'} "${story.title}". Nothing was changed.`);
      return;
    }
    setStoriesList(updateStoryStatusLocal(story.slug, next));
    setPublishFeedbackMsg(
      next === 'draft'
        ? `"${story.title}" is a draft again. Only admins can see it.`
        : `"${story.title}" is announced as coming soon.`
    );
    setTimeout(() => setPublishFeedbackMsg(null), 6000);
  };

  const handleCreateStory = async () => {
    if (!stTitle.trim()) return;
    const slug = stSlug.trim() || stTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newStory: Story = {
      slug,
      title: stTitle,
      hook: stHook || stSummary || 'A compelling new Towncrier story.',
      summary: stSummary || stHook || 'Full narrative coming soon.',
      period: stPeriod,
      year: stYear,
      categories: stCategory.split(',').map((c) => c.trim()).filter(Boolean) as any,
      region: (stRegion as 'Nigeria' | 'Global') || 'Nigeria',
      image: stImage || '/images/stories/admin-placeholder.jpg',
      imageAlt: stTitle,
      status: stStatus,
      readMinutes: stReadMinutes,
      formats: ['Archival photos', 'Narration'],
      theme: { bg: '#0f131c', fg: '#f1f2f4', accent: '#9db4f0', muted: '#737c90', surface: '#161b26', onAccent: '#0f131c' },
      chapters: [],
      reads: 0,
      isNew: true,
      published: 'Just now',
    };
    (newStory as any).isEditorial = true;
    if (!(await syncEditorialStoryToDb(newStory, newStory.status))) {
      showError(`We couldn't save "${stTitle}". Nothing was added. Please try again.`);
      return;
    }
    setStoriesList(addCustomStory(newStory));
    setShowAddStoryModal(false);
    setStTitle('');
    setStSlug('');
    setStHook('');
    setStSummary('');
    setStImage('');
  };

  const handleDeleteCustomStory = async (slug: string) => {
    if (!(await deleteUserStoryFromDb(slug))) {
      showError("We couldn't delete that story. Nothing was removed.");
      return;
    }
    setStoriesList(deleteCustomStory(slug));
  };

  // User stories handlers
  const handleToggleUserStoryStatus = async (slug: string, currentStatus: 'draft' | 'published') => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    setUserStoryActionLoading(slug);
    try {
      if (!(await setUserStoryStatusInDb(slug, nextStatus))) {
        showError(`We couldn't ${nextStatus === 'published' ? 'publish' : 'unpublish'} that story. Nothing was changed.`);
        return;
      }
      updateStoryStatusLocal(slug, nextStatus === 'published' ? 'published' : 'draft');
      setUserStories((prev) =>
        prev.map((s) => (s.slug === slug ? { ...s, status: nextStatus, updated_at: new Date().toISOString() } : s))
      );
      setStoriesList(getAllStories());
    } catch (e) {
      console.error('Failed to toggle user story status', e);
      showError("We couldn't change that story. Please try again.");
    } finally {
      setUserStoryActionLoading(null);
    }
  };

  const handleDeleteUserStory = async (slug: string) => {
    setUserStoryActionLoading(slug);
    try {
      if (!(await deleteUserStoryFromDb(slug))) {
        showError("We couldn't delete that story. Nothing was removed.");
        return;
      }
      deleteCustomStory(slug);
      setUserStories((prev) => prev.filter((s) => s.slug !== slug));
      setStoriesList(getAllStories());
    } catch (e) {
      console.error('Failed to delete user story', e);
      showError("We couldn't delete that story. Please try again.");
    } finally {
      setUserStoryActionLoading(null);
    }
  };

  // Filtered Community / User Stories
  const filteredUserStories = useMemo(() => {
    return userStories.filter((s) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        (s.author_name && s.author_name.toLowerCase().includes(q)) ||
        (s.story_data?.hook && s.story_data.hook.toLowerCase().includes(q)) ||
        (s.story_data?.categories && s.story_data.categories.some((c: string) => c.toLowerCase().includes(q)));

      const matchesStatus =
        userStoryFilter === 'all' || s.status === userStoryFilter;

      return matchesSearch && matchesStatus;
    });
  }, [userStories, searchQuery, userStoryFilter]);

  // Filtered Stories
  const filteredStories = useMemo(() => {
    return storiesList.filter((s) => {
      const matchesSearch =
        !searchQuery.trim() ||
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.hook.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.categories.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        storyStatusFilter === 'all' || s.status === storyStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [storiesList, searchQuery, storyStatusFilter]);

  // Filtered requests
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesSearch =
        !searchQuery.trim() ||
        r.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.email && r.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (r.category && r.category.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat =
        filterCategory === 'all' ||
        (r.category && r.category.toLowerCase() === filterCategory.toLowerCase());

      return matchesSearch && matchesCat;
    });
  }, [requests, searchQuery, filterCategory]);

  // Filtered donations
  const filteredDonations = useMemo(() => {
    return donations.filter((d) => {
      const matchesSearch =
        !searchQuery.trim() ||
        (d.email && d.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (d.payment_ref && d.payment_ref.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesFreq =
        filterCategory === 'all' ||
        (filterCategory === 'monthly' && d.frequency === 'monthly') ||
        (filterCategory === 'once' && d.frequency === 'once');

      return matchesSearch && matchesFreq;
    });
  }, [donations, searchQuery, filterCategory]);

  // Export CSV Helper
  const exportCsv = (filename: string, rows: object[]) => {
    if (!rows || !rows.length) return;
    const separator = ',';
    const keys = Object.keys(rows[0]);
    const csvContent =
      keys.join(separator) +
      '\n' +
      rows
        .map((row: any) =>
          keys
            .map((k) => {
              let cell = row[k] === null || row[k] === undefined ? '' : row[k];
              cell = cell instanceof Date ? cell.toLocaleString() : cell.toString().replace(/"/g, '""');
              if (cell.search(/("|,|\n)/g) >= 0) cell = `"${cell}"`;
              return cell;
            })
            .join(separator)
        )
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `${filename}-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Open modal with specific context
  const triggerSendMessage = (
    recipient: string = '',
    category: 'all' | 'newsletter' | 'story_request' | 'donation' | 'users' | 'community_stories' | 'inbox_reply' = 'all'
  ) => {
    setModalRecipient(recipient);
    setModalCategory(category);
    setModalOpen(true);
  };

  // All recipients combined across all tabs for top-bar general broadcast
  // Everyone the admin can pick as a recipient. Only newsletter subscribers carry a subscription status;
  // readers, requesters and donors are never counted as subscribers (C13).
  const allRecipientsCombined = useMemo(() => {
    const subscriptionStatus = new Map(subscribers.map((s) => [s.email.toLowerCase(), s.status || 'active']));
    const map = new Map<string, { email: string; name: string; isSubscriber: boolean; status?: 'active' | 'inactive' | 'unsubscribed'; referralCode?: string; friendsCount?: number; tokensLeft?: number }>();
    const add = (email: string | undefined | null, name?: string | null, account?: AdminUserProfile) => {
      if (!email) return;
      const key = email.toLowerCase();
      if (map.has(key)) return;
      map.set(key, {
        email,
        name: name || email.split('@')[0] || 'Reader',
        isSubscriber: subscriptionStatus.has(key),
        status: subscriptionStatus.get(key) as 'active' | 'inactive' | 'unsubscribed' | undefined,
        referralCode: account?.referral_code || undefined,
        friendsCount: account?.referrals_count,
        tokensLeft: account?.token_balance,
      });
    };
    adminUsers.forEach((u) => add(u?.email, u?.name, u));
    subscribers.forEach((s) => add(s?.email));
    inboxMessages.forEach((m) => add(m.sender_email, m.sender_name));
    requests.forEach((r) => add(r.email));
    donations.forEach((d) => add(d.email));
    return Array.from(map.values());
  }, [adminUsers, subscribers, inboxMessages, requests, donations]);

  return (
    <div className="min-h-screen w-full bg-ink text-canvas selection:bg-crier selection:text-white">
      {/* copyFeedback also holds a bare email to flip "Copied!" labels; only sentences are toasts. The Admin tab shows adminFeedback inline. */}
      {(() => {
        const toast =
          copyFeedback && copyFeedback.includes(' ')
            ? { type: copyFeedback.startsWith("We couldn't") ? 'error' : 'success', msg: copyFeedback }
            : adminFeedback && activeTab !== 'admin'
            ? adminFeedback
            : null;
        return toast ? (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 max-w-[90vw] rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium shadow-2xl ${
              toast.type === 'error' ? 'bg-rose-600 text-white' : 'bg-canvas text-ink'
            }`}
          >
            {toast.msg}
          </div>
        ) : null;
      })()}
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-md px-3 py-2.5 sm:px-6 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-canvas text-ink">
              <TowncrierMark className="h-5 w-5 sm:h-6 sm:w-6 text-crier" live />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-tight text-base sm:text-lg font-bold tracking-tight text-canvas">
                  Towncrier
                </span>
                <span className="rounded-full bg-crier/20 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-crier shrink-0">
                  Admin
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-canvas/50 truncate max-w-[120px] sm:max-w-[200px] md:max-w-none">
                {adminEmail}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
            {/* Top Command-K Search Trigger Button */}
            <button
              type="button"
              onClick={() => setShowCommandModal(true)}
              className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 px-2.5 sm:px-4 py-1.5 text-xs text-canvas/70 hover:text-canvas transition-all border border-white/5"
            >
              <SearchIcon className="h-3.5 w-3.5 text-canvas/40" />
              <span className="hidden sm:inline">Search pages, stories…</span>
              <kbd className="hidden sm:inline-flex items-center rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-canvas/50">
                ⌘K
              </kbd>
            </button>

            {/* Top Send Message Button (Opens with all templates) */}
            <button
              type="button"
              onClick={() => triggerSendMessage('', 'all')}
              className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-crier px-3 sm:px-4 py-1.5 sm:py-2 text-xs md:text-sm font-semibold text-white shadow-md hover:bg-crier/90 active:scale-95 transition-all"
            >
              <SendIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline sm:inline">Send Message</span>
            </button>

            <button
              type="button"
              onClick={loadData}
              title="Refresh data"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/10 text-canvas/80 hover:bg-white/20 hover:text-canvas transition-colors"
            >
              <RefreshCwIcon className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Log out"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/10 text-canvas/80 hover:bg-rose-500/20 hover:text-rose-400 transition-colors"
            >
              <LogOutIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* KPI Summaries - Horizontally scrollable on mobile */}
        <section className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar pb-1.5 sm:pb-0 -mx-3 px-3 sm:mx-0 sm:px-0">
          <div className="min-w-[160px] sm:min-w-0 flex-1 shrink-0 rounded-[18px] sm:rounded-[24px] bg-white/[0.04] border border-white/[0.08] p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-canvas/60">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider">Total Raised</span>
              <CoinsIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-criersoft" />
            </div>
            <p className="mt-2 sm:mt-3 font-tight text-xl sm:text-3xl font-bold tracking-tight text-canvas truncate">
              ₦{totalDonationSum.toLocaleString()}
            </p>
            <p className="mt-1 text-[10px] sm:text-xs text-canvas/50 truncate">From {keptDonations.length} gifts (refunds and cancellations left out)</p>
          </div>

          <div className="min-w-[160px] sm:min-w-0 flex-1 shrink-0 rounded-[18px] sm:rounded-[24px] bg-white/[0.04] border border-white/[0.08] p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-canvas/60">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider">Subscribers</span>
              <MailIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-criersoft" />
            </div>
            <p className="mt-2 sm:mt-3 font-tight text-xl sm:text-3xl font-bold tracking-tight text-canvas">
              {subscribers.length}
            </p>
            <p className="mt-1 text-[10px] sm:text-xs text-canvas/50 truncate">On the mailing list</p>
          </div>

          <div
            onClick={() => setActiveTab('users')}
            className="cursor-pointer min-w-[160px] sm:min-w-0 flex-1 shrink-0 rounded-[18px] sm:rounded-[24px] bg-white/[0.04] hover:bg-white/[0.08] transition-colors border border-white/[0.08] p-3.5 sm:p-5 group"
          >
            <div className="flex items-center justify-between text-canvas/60">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-criersoft font-bold">Users & Referrals</span>
              <UsersIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-crier group-hover:scale-110 transition-transform" />
            </div>
            <p className="mt-2 sm:mt-3 font-tight text-xl sm:text-3xl font-bold tracking-tight text-canvas">
              {adminUsers.length}
            </p>
            <p className="mt-1 text-[10px] sm:text-xs text-emerald-400 font-medium truncate">
              {adminUsers.reduce((a, u) => a + u.referrals_count, 0)} referral invites
            </p>
          </div>

          <div className="min-w-[160px] sm:min-w-0 flex-1 shrink-0 rounded-[18px] sm:rounded-[24px] bg-white/[0.04] border border-white/[0.08] p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-canvas/60">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider">Inquiries</span>
              <NewspaperIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-criersoft" />
            </div>
            <p className="mt-2 sm:mt-3 font-tight text-xl sm:text-3xl font-bold tracking-tight text-canvas">
              {requests.length}
            </p>
            <p className="mt-1 text-[10px] sm:text-xs text-canvas/50 truncate">{pendingRequestsCount} awaiting review</p>
          </div>
        </section>

        {/* Dashboard Navigation Tabs - Stretches full width with smooth horizontal scrolling on mobile */}
        <div className="border-b border-white/10 pb-3 sm:pb-4 -mx-3 px-3 sm:mx-0 sm:px-0">
          <div className="flex w-full overflow-x-auto no-scrollbar items-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full bg-white/10 p-1 sm:p-1.5 text-xs sm:text-sm font-semibold">
            {/* TAB 1: SUBSCRIBERS */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('newsletter');
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'newsletter'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <MailIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Subscribers</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {subscribers.length}
              </span>
            </button>

            {/* TAB: OUTBOX */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('outbox');
                setSearchQuery('');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'outbox'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <SendIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Outbox</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {outboxList.length}
              </span>
            </button>

            {/* TAB 1.5: INBOX & READER CORRESPONDENCE */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('inbox');
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'inbox'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <InboxIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Inbox</span>
              {unreadInboxCount > 0 ? (
                <span className="rounded-full bg-signal px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono font-bold text-white shadow-sm">
                  {unreadInboxCount} new
                </span>
              ) : (
                <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                  {inboxMessages.length}
                </span>
              )}
            </button>

            {/* TAB 1.8: REGISTERED USERS & REFERRALS */}
            <button
              type="button"
              onClick={() => {
                switchTab('users');
                setUserSearchQuery('');
                setUserFilterStatus('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <UsersIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Users & Referrals</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {adminUsers.length}
              </span>
            </button>

            {/* TAB 2: STORY REQUESTS */}
            <button
              type="button"
              onClick={() => {
                switchTab('requests');
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'requests'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <NewspaperIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Story Requests</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {requests.length}
              </span>
            </button>

            {/* TAB 3: DONATIONS & GIFTS */}
            <button
              type="button"
              onClick={() => {
                switchTab('donations');
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'donations'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <HeartHandshakeIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Donations & Gifts</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {donations.length}
              </span>
            </button>

            {/* TAB 4: COMMUNITY & AI USER STORIES */}
            <button
              type="button"
              onClick={() => {
                switchTab('user_stories');
                setSearchQuery('');
                setUserStoryFilter('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'user_stories'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <SparklesIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
              <span>Community Stories</span>
              <span className="rounded-full bg-white/20 text-white px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono font-bold">
                {userStories.length}
              </span>
            </button>

            {/* TAB 4.5: EDITORIAL STORIES */}
            <button
              type="button"
              onClick={() => {
                switchTab('stories');
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                activeTab === 'stories'
                  ? 'bg-crier text-white shadow-md'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              <BookOpenIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Editorial Stories</span>
              <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                {storiesList.length}
              </span>
            </button>

            {/* TAB 5: ADMIN (Super admin only) */}
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => {
                  switchTab('admin');
                  setSearchQuery('');
                  setFilterCategory('all');
                }}
                className={`shrink-0 sm:flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-colors whitespace-nowrap ${
                  activeTab === 'admin'
                    ? 'bg-crier text-white shadow-md'
                    : 'text-canvas/70 hover:text-canvas'
                }`}
              >
                <ShieldCheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Admin</span>
                <span className="rounded-full bg-white/20 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-mono">
                  {admins.length}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* TAB 0: STORIES CATALOG & PUBLICATION */}
        {activeTab === 'stories' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-tight text-2xl font-bold tracking-tight">Story Catalog & Publishing</h2>
                <p className="text-xs text-canvas/50">
                  Manage published stories and the ones marked Coming Soon.
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Status Filter Pills */}
                <div className="flex items-center gap-1 rounded-full bg-white/10 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setStoryStatusFilter('all')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      storyStatusFilter === 'all' ? 'bg-crier text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    All ({storiesList.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryStatusFilter('published')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      storyStatusFilter === 'published' ? 'bg-emerald-600 text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    Published ({storiesList.filter((s) => s.status === 'published').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryStatusFilter('in-research')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      storyStatusFilter === 'in-research' ? 'bg-amber-600 text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    Coming Soon ({storiesList.filter((s) => s.status === 'in-research').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryStatusFilter('draft')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      storyStatusFilter === 'draft' ? 'bg-slate-600 text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    Drafts ({storiesList.filter((s) => s.status === 'draft').length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => exportCsv('stories', storiesList)}
                  title="Export stories catalog as CSV"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-canvas transition-all"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAddStoryModal(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-crier hover:bg-crier/90 px-4 py-2 text-xs font-bold text-white transition-all shadow-lg"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Add New Story</span>
                </button>
              </div>
            </div>

            {/* Stories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStories.length === 0 ? (
                <div className="col-span-full py-16 text-center text-canvas/40 bg-white/[0.02] rounded-3xl border border-white/10">
                  <BookOpenIcon className="mx-auto h-10 w-10 text-canvas/20 mb-3" />
                  <p className="text-base font-semibold">No stories found matching your filter.</p>
                </div>
              ) : (
                filteredStories.map((story) => (
                  <div
                    key={story.slug}
                    className="group relative flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.03] p-5 hover:border-crier/50 transition-all shadow-md"
                  >
                    <div>
                      <div className="relative aspect-[16/9] rounded-xl bg-black/40 mb-4">
                        <div className="absolute inset-0 overflow-hidden rounded-xl">
                          <img
                            src={story.image}
                            alt={story.imageAlt || story.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/stories/admin-placeholder.jpg';
                            }}
                          />
                        </div>
                        
                        {/* Status Badge */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                          {story.status === 'published' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow backdrop-blur">
                              <CheckCircle2Icon className="h-3 w-3" /> Published
                            </span>
                          ) : story.status === 'draft' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow backdrop-blur">
                              <EyeOffIcon className="h-3 w-3" /> Draft
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow backdrop-blur">
                              <SparklesIcon className="h-3 w-3" /> Coming Soon
                            </span>
                          )}
                        </div>

                        {/* Three-Dot Options Menu Button */}
                        <div className="absolute top-2.5 right-2.5 z-20">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenStoryMenuSlug(openStoryMenuSlug === story.slug ? null : story.slug);
                            }}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/90 backdrop-blur transition-all shadow"
                            title="Options"
                          >
                            <MoreVerticalIcon className="h-4 w-4" />
                          </button>

                          {/* Options Dropdown */}
                          {openStoryMenuSlug === story.slug && (
                            <div className="absolute right-0 top-8 z-30 w-44 rounded-2xl border border-white/10 bg-ink p-1.5 shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-95">
                              <a
                                href={`/story/${story.slug}`}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => setOpenStoryMenuSlug(null)}
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas hover:bg-white/10 transition-colors"
                              >
                                <ExternalLinkIcon className="h-3.5 w-3.5 text-crier" />
                                <span>Preview Story</span>
                              </a>

                              {!(story.isCustom && story.status === 'published') && (
                                <button
                                  type="button"
                                  disabled={isSynthesizingEditorialSlug === story.slug}
                                  onClick={() => {
                                    setOpenStoryMenuSlug(null);
                                    handleOpenStoryInStudio(story);
                                  }}
                                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400/10 transition-colors text-left disabled:opacity-50"
                                >
                                  <SparklesIcon className={`h-3.5 w-3.5 text-amber-400 ${isSynthesizingEditorialSlug === story.slug ? 'animate-spin' : ''}`} />
                                  <span>{isSynthesizingEditorialSlug === story.slug ? 'Building draft…' : 'Open in Story Studio'}</span>
                                </button>
                              )}

                              {story.status !== 'published' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenStoryMenuSlug(null);
                                    setPublishConfirmStory(story);
                                  }}
                                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/10 transition-colors text-left"
                                >
                                  <CheckCircle2Icon className="h-3.5 w-3.5 text-emerald-400" />
                                  <span>Publish Now</span>
                                </button>
                              )}

                              {story.status === 'draft' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenStoryMenuSlug(null);
                                    handleMoveStory(story, 'in-research');
                                  }}
                                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas hover:bg-white/10 transition-colors text-left"
                                >
                                  <SparklesIcon className="h-3.5 w-3.5 text-amber-400" />
                                  <span>Announce as Coming Soon</span>
                                </button>
                              )}

                              {story.status !== 'draft' && !builtInSlugs.has(story.slug) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenStoryMenuSlug(null);
                                    setConfirmDialog({
                                      title: 'Move to Draft?',
                                      description: (
                                        <span>
                                          <strong className="text-white">"{story.title}"</strong> will disappear for readers
                                          {story.status === 'published' ? ' and stop being published' : ' and leave the Coming Soon shelf'}. Only
                                          admins can see a draft.
                                        </span>
                                      ),
                                      confirmLabel: 'Move to Draft',
                                      confirmVariant: 'warning',
                                      onConfirm: async () => {
                                        await handleMoveStory(story, 'draft');
                                      },
                                    });
                                  }}
                                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas hover:bg-white/10 transition-colors text-left"
                                >
                                  <EyeOffIcon className="h-3.5 w-3.5 text-canvas/60" />
                                  <span>Move to Draft</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenStoryMenuSlug(null);
                                  setDeleteConfirmStory(story);
                                }}
                                className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                              >
                                <Trash2Icon className="h-3.5 w-3.5 text-rose-400" />
                                <span>Delete Story</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-canvas/50 mb-1 font-mono">
                        <span>{story.period}</span>
                        <span>{story.readMinutes} min read</span>
                      </div>

                      <h3 className="font-tight text-lg font-bold text-canvas leading-tight group-hover:text-crier transition-colors">
                        {story.title}
                      </h3>

                      <p className="mt-2 text-xs text-canvas/70 line-clamp-2 leading-relaxed">
                        {story.hook}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {story.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-canvas/60"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Story Studio launcher & actions: pinned to bottom of card */}
                    <div className="mt-5 pt-3 border-t border-white/10 flex items-center gap-2">
                      {story.isCustom && story.status === 'published' ? (
                        /* Custom published stories: preview-only, no Studio editor */
                        <a
                          href={`/story/${story.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold transition-all shadow-sm bg-white/10 hover:bg-white/20 text-white active:scale-95"
                        >
                          <ExternalLinkIcon className="h-3.5 w-3.5" />
                          <span>Preview Story</span>
                        </a>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={isSynthesizingEditorialSlug === story.slug}
                            onClick={() => handleOpenStoryInStudio(story)}
                            className={`w-full flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold transition-all shadow-sm active:scale-95 ${
                              story.status === 'published'
                                ? 'bg-white/10 hover:bg-white/20 text-white'
                                : 'flex-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0a0d16]'
                            }`}
                          >
                            <SparklesIcon className={`h-3.5 w-3.5 ${isSynthesizingEditorialSlug === story.slug ? 'animate-spin' : ''}`} />
                            <span>
                              {isSynthesizingEditorialSlug === story.slug
                                ? 'Building draft…'
                                : story.status === 'published'
                                ? 'Edit in Studio'
                                : 'Build with Templates'}
                            </span>
                          </button>

                          {story.status !== 'published' && (
                            <button
                              type="button"
                              disabled={isSynthesizingEditorialSlug === story.slug}
                              onClick={() => setRegenerateConfirm({ title: story.title, run: () => handleRegenerateEditorialStory(story) })}
                              title="Rewrite the whole story, chapters and images from scratch"
                              className="flex items-center justify-center gap-1 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white px-2.5 py-2 text-xs font-semibold transition-all active:scale-95 disabled:opacity-50"
                            >
                              <RefreshCwIcon className={`h-3.5 w-3.5 text-amber-400 ${isSynthesizingEditorialSlug === story.slug ? 'animate-spin' : ''}`} />
                              <span className="hidden sm:inline">Regenerate</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 4.5: COMMUNITY & USER-GENERATED STORIES */}
        {activeTab === 'user_stories' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-tight text-2xl font-bold tracking-tight">Community & AI Stories</h2>
                  <span className="rounded-full bg-crier/20 text-criersoft border border-crier/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider font-mono">
                    Gangan Studio
                  </span>
                </div>
                <p className="text-xs text-canvas/50 mt-1">
                  Stories readers made with Gangan. Review drafts, publish or unpublish them, preview them, or remove them.
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Status Filter Pills */}
                <div className="flex items-center gap-1 rounded-full bg-white/10 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setUserStoryFilter('all')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      userStoryFilter === 'all' ? 'bg-crier text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    All ({userStories.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserStoryFilter('published')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      userStoryFilter === 'published' ? 'bg-emerald-600 text-white' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    Live on Archive ({userStories.filter((s) => s.status === 'published').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserStoryFilter('draft')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      userStoryFilter === 'draft' ? 'bg-white/20 text-white font-bold' : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    Drafts ({userStories.filter((s) => s.status === 'draft').length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => exportCsv('community-stories', userStories.map(s => ({
                    title: s.title,
                    slug: s.slug,
                    status: s.status,
                    author: s.author_name,
                    user_id: s.user_id || 'guest',
                    created_at: s.created_at || '',
                    updated_at: s.updated_at || '',
                  })))}
                  title="Export community stories as CSV"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-canvas transition-all"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Search filter input */}
            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5">
              <SearchIcon className="h-4 w-4 text-canvas/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, slug or keyword…"
                className="w-full bg-transparent text-sm text-canvas placeholder:text-canvas/40 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-canvas/40 hover:text-canvas"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Stories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUserStories.length === 0 ? (
                <div className="col-span-full py-16 text-center text-canvas/40 bg-white/[0.02] rounded-3xl border border-white/10">
                  <SparklesIcon className="mx-auto h-10 w-10 text-amber-400/40 mb-3" />
                  <p className="text-base font-semibold text-canvas/80">No community stories found.</p>
                  <p className="text-xs text-canvas/40 mt-1 max-w-sm mx-auto">
                    {searchQuery
                      ? 'No stories match your search.'
                      : userStoryFilter === 'draft'
                      ? 'No unpublished drafts found.'
                      : userStoryFilter === 'published'
                      ? 'No published community stories yet.'
                      : 'Stories readers make with Gangan will show up here.'}
                  </p>
                </div>
              ) : (
                filteredUserStories.map((story) => {
                  const isPub = story.status === 'published';
                  const coverImage = story.story_data?.image || '/images/stories/admin-placeholder.jpg';
                  const sceneCount = story.script_data?.scenes?.length || story.story_data?.chapters?.length || 0;
                  const hookText = story.story_data?.hook || story.story_data?.summary || 'Community generated interactive story.';
                  const authorAvatar = story.author_avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(story.author_name || 'Author')}`;
                  const isActionLoading = userStoryActionLoading === story.slug;

                  return (
                    <div
                      key={story.slug}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-5 hover:border-crier/50 transition-all shadow-md"
                    >
                      <div>
                        {/* Cover Image */}
                        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black/40 mb-4">
                          <img
                            src={coverImage}
                            alt={story.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/stories/admin-placeholder.jpg';
                            }}
                          />

                          {/* Status Badge */}
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                            {isPub ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow backdrop-blur">
                                <CheckCircle2Icon className="h-3 w-3" /> Live on Archive
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-stone/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow backdrop-blur border border-white/10">
                                <LockIcon className="h-3 w-3" /> Private Draft
                              </span>
                            )}
                          </div>

                          {/* Quick Preview Badge - opens in same tab with state back to user_stories tab */}
                          <div className="absolute top-2.5 right-2.5 z-10">
                            <Link
                              to={`/story/${story.slug}?fromAdmin=true`}
                              state={{ from: '/admin?tab=user_stories' }}
                              title="Preview story"
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/90 backdrop-blur transition-all shadow"
                            >
                              <ExternalLinkIcon className="h-3.5 w-3.5 text-crier" />
                            </Link>
                          </div>
                        </div>

                        {/* Author Badge & Date */}
                        <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-white/5">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={authorAvatar}
                              alt={story.author_name}
                              className="h-6 w-6 rounded-full bg-crier/20 object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-white truncate max-w-[130px]">
                                {story.author_name || 'Anonymous Reader'}
                              </p>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono text-canvas/40 shrink-0">
                            {story.created_at ? new Date(story.created_at).toLocaleDateString() : 'Recent'}
                          </span>
                        </div>

                        {/* Title & Hook */}
                        <h3 className="font-tight text-lg font-bold text-canvas leading-tight group-hover:text-crier transition-colors">
                          {story.title}
                        </h3>

                        <p className="mt-2 text-xs text-canvas/70 line-clamp-2 leading-relaxed">
                          {hookText}
                        </p>

                        {/* Metadata Pills */}
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-canvas/50">
                          <span className="rounded-md bg-white/5 px-2 py-0.5">
                            {story.story_data?.period || 'Historical'}
                          </span>
                          {sceneCount > 0 && (
                            <span className="rounded-md bg-white/5 px-2 py-0.5 text-canvas/80">
                              {sceneCount} Scenes
                            </span>
                          )}
                          <span className="rounded-md bg-white/5 px-2 py-0.5 text-criersoft">
                            Slug: /{story.slug}
                          </span>
                        </div>
                      </div>

                      {/* Moderation Controls Toolbar */}
                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                        {/* Toggle Status (Unpublish vs Publish) */}
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => {
                            if (isPub) {
                              setConfirmDialog({
                                title: 'Unpublish Community Story?',
                                description: (
                                  <span>
                                    Unpublish <strong className="text-white">"{story.title}"</strong>? It goes back to drafts and readers will no longer see it.
                                  </span>
                                ),
                                confirmLabel: 'Unpublish Story',
                                confirmVariant: 'warning',
                                onConfirm: async () => {
                                  await handleToggleUserStoryStatus(story.slug, story.status);
                                },
                              });
                            } else {
                              handleToggleUserStoryStatus(story.slug, story.status);
                            }
                          }}
                          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold transition-all ${
                            isPub
                              ? 'bg-white/10 text-canvas/80 hover:bg-white/20 border border-white/20'
                              : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30'
                          }`}
                        >
                          {isActionLoading ? (
                            <Loader2Icon className="h-3.5 w-3.5 animate-spin" />
                          ) : isPub ? (
                            <>
                              <EyeOffIcon className="h-3.5 w-3.5" />
                              <span>Unpublish (Move to Draft)</span>
                            </>
                          ) : (
                            <>
                              <GlobeIcon className="h-3.5 w-3.5" />
                              <span>Publish to Archive</span>
                            </>
                          )}
                        </button>

                        {/* Preview Story Button - opens in same tab with state back to user_stories tab */}
                        <Link
                          to={`/story/${story.slug}?fromAdmin=true`}
                          state={{ from: '/admin?tab=user_stories' }}
                          className="flex items-center justify-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 py-2 px-3 text-xs font-semibold text-white transition-colors"
                          title="Open story"
                        >
                          <EyeIcon className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Preview</span>
                        </Link>

                        {/* Delete Story Button */}
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => {
                            setConfirmDialog({
                              title: 'Delete Community Story?',
                              description: (
                                <span>
                                  Delete <strong className="text-white">"{story.title}"</strong> for good? You can't undo this.
                                </span>
                              ),
                              confirmLabel: 'Delete Story',
                              confirmVariant: 'danger',
                              onConfirm: async () => {
                                await handleDeleteUserStory(story.slug);
                              },
                            });
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-colors shrink-0"
                          title="Delete story"
                        >
                          <Trash2Icon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {/* TAB 1: NEWSLETTER SUBSCRIBERS */}
        {activeTab === 'newsletter' && (
          <section className="space-y-6 animate-in fade-in duration-200">
            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Newsletter Audience
                  </h2>
                  <span className="flex items-center gap-1.5 rounded-full bg-crier/20 border border-crier/30 px-2.5 py-0.5 text-[11px] font-mono text-criersoft font-bold">
                    <UsersIcon className="h-3 w-3" />
                    {subscribers.length} Subscribers
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-canvas/60 mt-1 max-w-2xl">
                  Manage who gets the newsletter and send new stories. Inactive subscribers don't get emails.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => triggerSendMessage('', 'newsletter')}
                  className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-4 py-2 text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  <SendIcon className="h-3.5 w-3.5" />
                  <span>Broadcast Story Drop</span>
                </button>

                <button
                  type="button"
                  onClick={() => exportCsv('towncrier-subscribers', subscribers)}
                  disabled={subscribers.length === 0}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5 text-criersoft" />
                  <span>Export CSV</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    setIsLoading(true);
                    const data = await getSubscribers();
                    setSubscribers(data);
                    setIsLoading(false);
                  }}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <RefreshCwIcon className={`h-3.5 w-3.5 text-criersoft ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/5 p-1 text-xs font-semibold border border-white/10">
                {[
                  { id: 'all', label: `All (${subscribers.length})` },
                  { id: 'active', label: `Active (${subscribers.filter((s) => s.status === 'active' || !s.status).length})` },
                  { id: 'inactive', label: `Inactive (${subscribers.filter((s) => s.status === 'inactive').length})` },
                  { id: 'unsubscribed', label: `Unsubscribed (${subscribers.filter((s) => s.status === 'unsubscribed').length})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSubscriberStatusFilter(f.id as any)}
                    className={`rounded-xl px-3 py-1.5 transition-colors whitespace-nowrap ${
                      subscriberStatusFilter === f.id
                        ? 'bg-crier text-white shadow-sm'
                        : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {/* Search */}
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-canvas/40" />
                  <input
                    type="text"
                    placeholder="Search by email…"
                    value={subscriberSearchQuery}
                    onChange={(e) => setSubscriberSearchQuery(e.target.value)}
                    className="w-full rounded-full bg-white/10 border border-white/10 py-1.5 pl-8 pr-3 text-xs text-canvas placeholder:text-canvas/40 focus:outline-none focus:border-crier/60"
                  />
                  {subscriberSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setSubscriberSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-canvas/40 hover:text-canvas"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Sort */}
                <select
                  value={subscriberSortBy}
                  onChange={(e) => setSubscriberSortBy(e.target.value as any)}
                  className="rounded-full bg-white/10 border border-white/10 px-3 py-1.5 text-xs text-canvas focus:outline-none"
                >
                  <option value="newest" className="bg-ink text-canvas">Newest Joined</option>
                  <option value="oldest" className="bg-ink text-canvas">Oldest First</option>
                  <option value="email" className="bg-ink text-canvas">Email (A-Z)</option>
                </select>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]">
              <div className={tableScroll}>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04] text-[11px] font-mono uppercase tracking-wider text-canvas/50">
                      <th className="px-6 py-3.5">Email Address</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Subscribed Date</th>
                      <th className="px-6 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {filteredSubscribers.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-canvas/40">
                          No subscribers match your search.
                        </td>
                      </tr>
                    ) : (
                      filteredSubscribers.map((sub) => {
                        const isInactive = sub.status === 'inactive';
                        const isUnsubscribed = sub.status === 'unsubscribed';

                        return (
                          <tr key={sub.id} onClick={() => setSelectedSubscriberForDetail(sub)} className="cursor-pointer hover:bg-white/[0.05] transition-colors">
                            <td className="px-6 py-4 font-medium text-canvas flex items-center gap-2">
                              <MailIcon className={`h-4 w-4 ${isInactive ? 'text-amber-400/80' : isUnsubscribed ? 'text-rose-400/80' : 'text-crier/80'}`} />
                              <span className={isInactive ? 'line-through text-canvas/50' : ''}>{sub.email}</span>
                            </td>
                            <td className="px-6 py-4">
                              {isInactive ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                                  <AlertCircleIcon className="h-3 w-3" />
                                  <span>Inactive</span>
                                </span>
                              ) : isUnsubscribed ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-xs font-semibold text-rose-300">
                                  <XCircleIcon className="h-3 w-3" />
                                  <span>Unsubscribed</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                                  <CheckCircle2Icon className="h-3 w-3" />
                                  <span>Active</span>
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-xs text-canvas/60">
                              {new Date(sub.created_at).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </td>
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                              <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                                <button
                                  type="button"
                                  onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `sub-${sub.id}` ? null : `sub-${sub.id}`)}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                                  title="Options"
                                >
                                  <MoreVerticalIcon className="h-4 w-4" />
                                </button>

                                {openRowActionMenuId === `sub-${sub.id}` && (
                                  <div className="absolute right-0 top-9 z-30 w-48 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        triggerSendMessage(sub.email, 'newsletter');
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors text-left"
                                    >
                                      <SendIcon className="h-3.5 w-3.5 text-criersoft" />
                                      <span>Send Message</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        handleCopyEmail(sub.email);
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                    >
                                      <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                                      <span>{copyFeedback === sub.email ? 'Copied!' : 'Copy Email'}</span>
                                    </button>

                                    <div className="my-1 border-t border-white/10" />

                                    {isInactive ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenRowActionMenuId(null);
                                          setConfirmDialog({
                                            title: 'Reactivate Subscriber?',
                                            description: (
                                              <span>
                                                Reactivate <strong className="text-white">{sub.email}</strong>? They'll start getting new stories and newsletters again.
                                              </span>
                                            ),
                                            confirmLabel: 'Reactivate Subscriber',
                                            confirmVariant: 'primary',
                                            onConfirm: async () => {
                                              await handleToggleSubscriberStatus(sub.email, 'inactive');
                                            },
                                          });
                                        }}
                                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/10 transition-colors text-left"
                                      >
                                        <CheckCircle2Icon className="h-3.5 w-3.5 text-emerald-400" />
                                        <span>Reactivate Subscriber</span>
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenRowActionMenuId(null);
                                          setConfirmDialog({
                                            title: 'Deactivate Subscriber?',
                                            description: (
                                              <span>
                                                Deactivate <strong className="text-white">{sub.email}</strong>? They won't get newsletters until you reactivate them.
                                              </span>
                                            ),
                                            confirmLabel: 'Deactivate Subscriber',
                                            confirmVariant: 'warning',
                                            onConfirm: async () => {
                                              await handleToggleSubscriberStatus(sub.email, 'active');
                                            },
                                          });
                                        }}
                                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/10 transition-colors text-left"
                                      >
                                        <AlertCircleIcon className="h-3.5 w-3.5 text-amber-400" />
                                        <span>Deactivate</span>
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: STORY REQUESTS */}
        {activeTab === 'requests' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-tight text-2xl font-bold tracking-tight">
                  Public Story Inquiries & Archive Requests
                </h2>
                <p className="text-xs text-canvas/50">
                  Stories readers have asked us to research, with any fee they paid.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportCsv('story-requests', requests)}
                  title="Export requests list as CSV"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-1.5 text-xs font-semibold text-canvas transition-all"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>
                <FilterIcon className="h-3.5 w-3.5 text-canvas/40" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                >
                  <option value="all" className="bg-ink text-canvas">All Categories</option>
                  <option value="Colonial Resistance" className="bg-ink text-canvas">Colonial Resistance</option>
                  <option value="Cultural Icons" className="bg-ink text-canvas">Cultural Icons</option>
                  <option value="Artifacts & Heritage" className="bg-ink text-canvas">Artifacts & Heritage</option>
                  <option value="General" className="bg-ink text-canvas">General</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRequests.length === 0 ? (
                <div className="col-span-full rounded-[24px] border border-white/10 bg-white/[0.02] p-12 text-center text-canvas/40">
                  No story requests match your search.
                </div>
              ) : (
                filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    onClick={() => setSelectedRequestForDetail(req)}
                    className="cursor-pointer flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.03] p-6 hover:border-crier/60 hover:bg-white/[0.05] transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-criersoft">
                          {req.category || 'General'}
                        </span>

                        <select
                          value={req.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            handleStatusChange(req.id, e.target.value as StoryRequestRecord['status'])
                          }
                          className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider focus:outline-none ${
                            req.status === 'Published'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : req.status === 'In Research'
                              ? 'bg-amber-500/20 text-amber-400'
                              : req.status === 'Refunded'
                              ? 'bg-rose-500/20 text-rose-400'
                              : req.status === 'Archived'
                              ? 'bg-stone-500/20 text-stone-400'
                              : 'bg-crier/20 text-crier'
                          }`}
                        >
                          <option value="Requested" className="bg-ink text-canvas">Requested</option>
                          <option value="In Research" className="bg-ink text-canvas">In Research</option>
                          <option value="Published" className="bg-ink text-canvas">Published</option>
                          <option value="Archived" className="bg-ink text-canvas">Archived</option>
                          <option value="Refunded" className="bg-ink text-canvas">Refunded</option>
                        </select>
                      </div>

                      <h3 className="font-tight text-lg font-bold leading-snug text-canvas">
                        {req.topic}
                      </h3>

                      {req.why && (
                        <p className="text-xs text-canvas/70 italic border-l-2 border-crier/40 pl-3 py-0.5">
                          "{req.why}"
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-canvas/50 pt-2 border-t border-white/5">
                        <span>
                          Submitter:{' '}
                          <strong className="text-canvas/80">
                            {req.email || 'Anonymous Reader'}
                          </strong>
                        </span>
                        {req.fee_amount > 0 && (
                          <span>
                            Research Fee:{' '}
                            <strong className="text-emerald-400">
                              ₦{Number(req.fee_amount).toLocaleString()}
                            </strong>
                          </span>
                        )}
                        <span>Votes: {req.votes}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/5">
                      <span className="text-[11px] font-mono text-canvas/40">
                        {new Date(req.created_at).toLocaleDateString()}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isSynthesizingRequest === req.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDraftRequestInStudio(req);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0a0d16] px-3.5 py-1 text-xs font-bold transition-all shadow-sm active:scale-95 disabled:opacity-50"
                        >
                          <SparklesIcon className={`h-3 w-3 ${isSynthesizingRequest === req.id ? 'animate-spin' : ''}`} />
                          <span>{isSynthesizingRequest === req.id ? 'Building draft…' : draftForRequest(req) ? 'Open in Studio' : 'Draft in Studio'}</span>
                        </button>

                        {draftForRequest(req) && draftForRequest(req)!.status !== 'published' && (
                          <button
                            type="button"
                            disabled={isSynthesizingRequest === req.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              const draft = draftForRequest(req)!;
                              setRegenerateConfirm({ title: draft.title, run: () => buildRequestDraft(req, draft.slug) });
                            }}
                            title="Rewrite this draft from scratch"
                            className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 text-xs font-semibold transition-colors active:scale-95 disabled:opacity-50"
                          >
                            <RefreshCwIcon className={`h-3 w-3 text-amber-400 ${isSynthesizingRequest === req.id ? 'animate-spin' : ''}`} />
                            <span className="hidden sm:inline">Regenerate</span>
                          </button>
                        )}

                        {req.email && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              triggerSendMessage(req.email, 'story_request');
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-3 py-1 text-xs font-semibold transition-colors"
                          >
                            <SendIcon className="h-3 w-3" />
                            <span>Update</span>
                          </button>
                        )}

                        <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `req-${req.id}` ? null : `req-${req.id}`)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                            title="More options"
                          >
                            <MoreVerticalIcon className="h-3.5 w-3.5" />
                          </button>

                          {openRowActionMenuId === `req-${req.id}` && (
                            <div className="absolute right-0 bottom-9 z-30 w-52 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenRowActionMenuId(null);
                                  setSelectedRequestForDetail(req);
                                }}
                                className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors text-left"
                              >
                                <EyeIcon className="h-3.5 w-3.5 text-criersoft" />
                                <span>Inspect Request</span>
                              </button>

                              {req.status !== 'Refunded' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenRowActionMenuId(null);
                                    setBillingReason('');
                                    setAdminBillingModal({
                                      type: 'refund_request',
                                      id: req.id,
                                      email: req.email || 'Anonymous Reader',
                                      amount: Number(req.fee_amount || 0),
                                      paymentRef: req.payment_ref,
                                      topic: req.topic,
                                    });
                                  }}
                                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                                >
                                  <CornerDownLeftIcon className="h-3.5 w-3.5 text-rose-400" />
                                  <span>Refund Requested Story</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 3: DONATIONS */}
        {activeTab === 'donations' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-tight text-2xl font-bold tracking-tight">
                  Independent Patron Donations
                </h2>
                <p className="text-xs text-canvas/50">
                  Direct contributions powering oral research, archives, sound, and visual design.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportCsv('donations', donations)}
                  title="Export donations list as CSV"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-1.5 text-xs font-semibold text-canvas transition-all"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>
                <FilterIcon className="h-3.5 w-3.5 text-canvas/40" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                >
                  <option value="all" className="bg-ink text-canvas">All Gifts</option>
                  <option value="monthly" className="bg-ink text-canvas">Monthly Patrons</option>
                  <option value="once" className="bg-ink text-canvas">One-Time Gifts</option>
                </select>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]">
              <div className={tableScroll}>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04] text-[11px] font-mono uppercase tracking-wider text-canvas/50">
                      <th className="px-6 py-3.5">Donor</th>
                      <th className="px-6 py-3.5">Amount</th>
                      <th className="px-6 py-3.5">Frequency</th>
                      <th className="px-6 py-3.5">Reference</th>
                      <th className="px-6 py-3.5">Date</th>
                      <th className="px-6 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {filteredDonations.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-canvas/40">
                          No donations found matching criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredDonations.map((don) => (
                        <tr key={don.id} onClick={() => setSelectedDonationForDetail(don)} className="cursor-pointer hover:bg-white/[0.05] transition-colors">
                          <td className="px-6 py-4">
                            {don.is_anonymous ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
                                <UserCheckIcon className="h-3 w-3" /> Anonymous Patron
                              </span>
                            ) : (
                              <div className="flex items-center gap-2 text-canvas font-medium">
                                <MailIcon className="h-3.5 w-3.5 text-criersoft shrink-0" />
                                <span>{don.email || 'Unlisted Patron'}</span>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 font-tight text-base font-bold text-canvas">
                            ₦{Number(don.amount).toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  don.frequency === 'monthly'
                                    ? 'bg-crier/20 text-criersoft'
                                    : 'bg-white/10 text-canvas/70'
                                }`}
                              >
                                {don.frequency === 'monthly' ? 'Monthly' : 'One-time'}
                              </span>
                              {don.status === 'refunded' && (
                                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-400">
                                  Refunded
                                </span>
                              )}
                              {don.status === 'cancelled' && (
                                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                                  Monthly Cancelled
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs text-canvas/60">
                            {don.payment_ref || 'TC-DIRECT'}
                          </td>
                          <td className="px-6 py-4 text-xs text-canvas/60">
                            {new Date(don.created_at).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `don-${don.id}` ? null : `don-${don.id}`)}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                                title="Options"
                              >
                                <MoreVerticalIcon className="h-4 w-4" />
                              </button>

                              {openRowActionMenuId === `don-${don.id}` && (
                                <div className="absolute right-0 top-9 z-30 w-48 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                                  {!don.is_anonymous && don.email && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        triggerSendMessage(don.email!, 'donation');
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors text-left"
                                    >
                                      <SendIcon className="h-3.5 w-3.5 text-criersoft" />
                                      <span>Send Gratitude</span>
                                    </button>
                                  )}

                                  {don.email && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        handleCopyEmail(don.email!);
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                    >
                                      <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                                      <span>Copy Email</span>
                                    </button>
                                  )}

                                  <button
                                    type="button"
                                    onClick={async () => {
                                      setOpenRowActionMenuId(null);
                                      try {
                                        await navigator.clipboard.writeText(don.payment_ref || don.id);
                                        setCopyFeedback('Payment reference copied.');
                                        setTimeout(() => setCopyFeedback(null), 2000);
                                      } catch {}
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/70 hover:bg-white/10 transition-colors text-left"
                                  >
                                    <FileTextIcon className="h-3.5 w-3.5" />
                                    <span>Copy Payment Ref</span>
                                  </button>

                                  {don.frequency === 'monthly' && don.status !== 'cancelled' && don.status !== 'refunded' && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        setBillingReason('');
                                        setAdminBillingModal({
                                          type: 'cancel_subscription',
                                          id: don.id,
                                          email: don.email || 'Anonymous Patron',
                                          amount: Number(don.amount),
                                          paymentRef: don.payment_ref,
                                        });
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/10 transition-colors text-left"
                                    >
                                      <XCircleIcon className="h-3.5 w-3.5 text-amber-400" />
                                      <span>Cancel Monthly Gift</span>
                                    </button>
                                  )}

                                  {don.status !== 'refunded' && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        setBillingReason('');
                                        setAdminBillingModal({
                                          type: 'refund_donation',
                                          id: don.id,
                                          email: don.email || 'Anonymous Patron',
                                          amount: Number(don.amount),
                                          paymentRef: don.payment_ref,
                                        });
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                                    >
                                      <CornerDownLeftIcon className="h-3.5 w-3.5 text-rose-400" />
                                      <span>Refund Support</span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: ADMIN MANAGEMENT (Super Admin Only) */}
        {activeTab === 'admin' && isSuperAdmin && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-tight text-2xl font-bold tracking-tight">
                  Admin Accounts
                </h2>
                <p className="text-xs text-canvas/50">
                  Manage who can use the admin console. Only you can see this.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => exportCsv('admins', admins)}
                  title="Export admins list as CSV"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-canvas transition-all"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAddAdmin(!showAddAdmin);
                    setAdminFeedback(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-crier px-5 py-2 text-xs font-semibold text-white hover:bg-crier/90 active:scale-95 transition-all"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Add Admin</span>
                </button>
              </div>
            </div>

            {/* Feedback Alert */}
            {adminFeedback && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center gap-2.5 rounded-2xl p-3.5 text-xs font-medium ${
                  adminFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                }`}
              >
                {adminFeedback.type === 'success' ? (
                  <CheckCircle2Icon className="h-4 w-4 shrink-0" />
                ) : (
                  <SparklesIcon className="h-4 w-4 shrink-0" />
                )}
                <span>{adminFeedback.msg}</span>
              </motion.div>
            )}

            {/* Add Admin Form */}
            {showAddAdmin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-[24px] border border-crier/30 bg-white/[0.04] p-6 space-y-4"
              >
                <h3 className="font-tight text-lg font-bold text-canvas flex items-center gap-2">
                  <PlusIcon className="h-4 w-4 text-crier" />
                  New Admin Account
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-canvas/50">Email *</label>
                    <input
                      type="email"
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      placeholder="admin@example.com"
                      className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-2 focus:ring-crier"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-canvas/50">Name</label>
                    <input
                      type="text"
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="Their name"
                      className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-sm text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-2 focus:ring-crier"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-canvas/50">Role</label>
                    <select
                      value={newAdminRole}
                      onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                      className="w-full rounded-xl bg-[#141824] border border-white/10 px-4 py-2.5 text-sm text-canvas focus:outline-none focus:ring-2 focus:ring-crier"
                    >
                      <option value="admin">Administrator</option>
                      <option value="super_admin">Super Admin (Unlimited Access)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleAddAdmin}
                    disabled={adminActionLoading}
                    className="flex items-center gap-2 rounded-full bg-crier px-6 py-2 text-sm font-semibold text-white hover:bg-crier/90 active:scale-[0.99] disabled:opacity-50 transition-all"
                  >
                    {adminActionLoading ? (
                      <Loader2Icon className="h-4 w-4 animate-spin" />
                    ) : (
                      <PlusIcon className="h-4 w-4" />
                    )}
                    {adminActionLoading ? 'Adding…' : 'Add Admin'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddAdmin(false)}
                    className="rounded-full px-4 py-2 text-sm font-semibold text-canvas/60 hover:text-canvas transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {/* Admin Table */}
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]">
              <div className={tableScroll}>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04] text-[11px] font-mono uppercase tracking-wider text-canvas/50">
                      <th className="px-6 py-3.5">Email</th>
                      <th className="px-6 py-3.5">Name</th>
                      <th className="px-6 py-3.5">Role</th>
                      <th className="px-6 py-3.5">Added</th>
                      <th className="px-6 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {admins.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-canvas/40">
                          {isLoading ? 'Loading admin accounts…' : 'No admin accounts found.'}
                        </td>
                      </tr>
                    ) : (
                      admins.map((admin) => (
                        <tr key={admin.id} onClick={() => setSelectedAdminForDetail(admin)} className="cursor-pointer hover:bg-white/[0.05] transition-colors">
                          <td className="px-6 py-4 font-medium text-canvas flex items-center gap-2">
                            <ShieldCheckIcon className="h-4 w-4 text-crier/80" />
                            <span>{admin.email}</span>
                          </td>
                          <td className="px-6 py-4 text-canvas/80">
                            {admin.name || 'Admin'}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {admin.role === 'super_admin' ? (
                                <span className="rounded-full bg-crier/20 border border-crier/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crier">
                                  Super Admin
                                </span>
                              ) : (
                                <span className="rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-canvas/70">
                                  Admin
                                </span>
                              )}
                              {admin.invite_status === 'pending' && (
                                <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-300">
                                  Invited
                                </span>
                              )}
                              {admin.invite_status === 'expired' && (
                                <span className="rounded-full bg-red-400/15 border border-red-400/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-red-300">
                                  Invite expired
                                </span>
                              )}
                              </div>
                          </td>
                          <td className="px-6 py-4 text-xs text-canvas/60">
                            {new Date(admin.created_at).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            {admin.email.toLowerCase() !== adminEmail.toLowerCase() ? (
                              <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                                <button
                                  type="button"
                                  onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `adm-${admin.id}` ? null : `adm-${admin.id}`)}
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                                  title="Options"
                                >
                                  <MoreVerticalIcon className="h-4 w-4" />
                                </button>

                                {openRowActionMenuId === `adm-${admin.id}` && (
                                  <div className="absolute right-0 top-9 z-30 w-48 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        handleCopyEmail(admin.email);
                                      }}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                    >
                                      <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                                      <span>Copy Admin Email</span>
                                    </button>

                                    {isSuperAdmin && admin.invite_status !== 'accepted' && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenRowActionMenuId(null);
                                          handleResendInvite(admin);
                                        }}
                                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                      >
                                        <MailIcon className="h-3.5 w-3.5 text-canvas/60" />
                                        <span>{admin.invite_status ? 'Resend Invite' : 'Send Invite'}</span>
                                      </button>
                                    )}

                                    <div className="my-1 border-t border-white/10" />

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenRowActionMenuId(null);
                                        setConfirmDialog({
                                          title: 'Remove Administrator?',
                                          description: (
                                            <span>
                                              Remove admin access for <strong className="text-white">{admin.name || admin.email}</strong> ({admin.email})? They'll lose access to the admin console straight away.
                                            </span>
                                          ),
                                          confirmLabel: 'Remove Admin',
                                          confirmVariant: 'danger',
                                          onConfirm: async () => {
                                            await handleRemoveAdmin(admin);
                                          },
                                        });
                                      }}
                                      disabled={adminActionLoading}
                                      className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                                    >
                                      <Trash2Icon className="h-3.5 w-3.5 text-rose-400" />
                                      <span>Remove Admin</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-xs text-canvas/30">Active Self</span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 1.2: REGISTERED USERS & REFERRALS                                     */}
        {/* ========================================================================= */}
        {activeTab === 'users' && (
          <section className="space-y-6 animate-in fade-in duration-200">
            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Registered Users & Referrals
                  </h2>
                  <span className="flex items-center gap-1.5 rounded-full bg-crier/20 border border-crier/30 px-2.5 py-0.5 text-[11px] font-mono text-criersoft font-bold">
                    <UsersIcon className="h-3 w-3" />
                    {adminUsers.length} Members
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-canvas/60 mt-1 max-w-2xl">
                  Everyone who has signed up, with their activity, referrals, token balances and the stories they've made.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => triggerSendMessage('', 'users')}
                  className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-4 py-2 text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  <SendIcon className="h-3.5 w-3.5" />
                  <span>Message Users</span>
                </button>

                <button
                  type="button"
                  onClick={() => exportCsv('towncrier-registered-users', adminUsers)}
                  disabled={adminUsers.length === 0}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5 text-criersoft" />
                  <span>Export CSV</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    setIsLoading(true);
                    const users = await getAllUsersForAdmin();
                    setAdminUsers(users);
                    setIsLoading(false);
                  }}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <RefreshCwIcon className={`h-3.5 w-3.5 text-criersoft ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/5 p-1 text-xs font-semibold border border-white/10">
                {[
                  { id: 'all', label: `All (${adminUsers.length})` },
                  { id: 'active', label: `Active (${adminUsers.filter((u) => u.status === 'active').length})` },
                  { id: 'new', label: `New Joiners (${adminUsers.filter((u) => u.status === 'new').length})` },
                  { id: 'inactive', label: `Inactive (${adminUsers.filter((u) => u.status === 'inactive').length})` },
                  { id: 'top_referrers', label: `Referrers (${adminUsers.filter((u) => u.referrals_count > 0).length})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setUserFilterStatus(f.id as any)}
                    className={`rounded-xl px-3 py-1.5 transition-colors whitespace-nowrap ${
                      userFilterStatus === f.id
                        ? 'bg-crier text-white shadow-sm'
                        : 'text-canvas/70 hover:text-canvas'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {/* Search */}
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-canvas/40" />
                  <input
                    type="text"
                    placeholder="Search name, email or referral code…"
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="w-full rounded-full bg-white/10 border border-white/10 py-1.5 pl-8 pr-3 text-xs text-canvas placeholder:text-canvas/40 focus:outline-none focus:border-crier/60"
                  />
                  {userSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setUserSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-canvas/40 hover:text-canvas"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Sort */}
                <select
                  value={userSortBy}
                  onChange={(e) => setUserSortBy(e.target.value as any)}
                  className="rounded-full bg-white/10 border border-white/10 px-3 py-1.5 text-xs text-canvas focus:outline-none"
                >
                  <option value="newest" className="bg-ink text-canvas">Newest Joined</option>
                  <option value="referrals" className="bg-ink text-canvas">Most Referrals</option>
                  <option value="tokens" className="bg-ink text-canvas">Highest Tokens</option>
                  <option value="stories" className="bg-ink text-canvas">Most Stories</option>
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]">
              <div className={tableScroll}>
                <table className="w-full text-left text-sm text-canvas">
                  <thead className="border-b border-white/10 bg-white/[0.04] text-[11px] font-mono uppercase tracking-wider text-canvas/50">
                    <tr>
                      <th className="px-5 py-3.5">User</th>
                      <th className="px-4 py-3.5">Active State</th>
                      <th className="px-4 py-3.5">Referrals & Link</th>
                      <th className="px-4 py-3.5">Stories Created</th>
                      <th className="px-4 py-3.5">Tokens</th>
                      <th className="px-4 py-3.5">Signed Up</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {filteredAdminUsers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-canvas/50">
                          <UsersIcon className="h-8 w-8 mx-auto mb-2 opacity-30" />
                          <p className="font-semibold text-sm">No registered users found</p>
                          <p className="text-xs text-canvas/40 mt-1">
                            {userSearchQuery ? 'Try a different search.' : 'New sign-ups will show up here.'}
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredAdminUsers.map((user) => (
                        <tr key={user.id} onClick={() => setSelectedUserForDetail(user)} className="cursor-pointer hover:bg-white/[0.05] transition-colors">
                          {/* User Column */}
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={user.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.email}`}
                                alt={user.name}
                                className="h-9 w-9 rounded-full bg-white/10 object-cover border border-white/20 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-semibold text-sm text-white truncate">{user.name}</p>
                                <p className="text-xs text-canvas/60 truncate font-mono">{user.email}</p>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      await navigator.clipboard.writeText(user.id);
                                      setCopyFeedback('User ID copied.');
                                      setTimeout(() => setCopyFeedback(null), 2000);
                                    } catch {}
                                  }}
                                  className="text-[10px] text-canvas/40 hover:text-criersoft font-mono flex items-center gap-1 mt-0.5"
                                >
                                  <span>ID: {user.id.slice(0, 8)}...</span>
                                  <CopyIcon className="h-2.5 w-2.5 opacity-60" />
                                </button>
                              </div>
                            </div>
                          </td>

                          {/* Active State Column */}
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex flex-col gap-1">
                              {user.status === 'active' ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 w-fit">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  <span>Active Now</span>
                                </span>
                              ) : user.status === 'new' ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-blue-400 w-fit">
                                  <SparklesIcon className="h-3 w-3" />
                                  <span>New Joiner</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-canvas/60 w-fit">
                                  <span className="h-1.5 w-1.5 rounded-full bg-canvas/40" />
                                  <span>Inactive</span>
                                </span>
                              )}
                              <span className="text-[10px] text-canvas/40 font-mono">
                                {formatLastActive(user.last_active_at)}
                              </span>
                            </div>
                          </td>

                          {/* Referrals & Link Column */}
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-xs font-bold text-white bg-white/10 border border-white/10 rounded-md px-2 py-0.5">
                                  {user.referral_code}
                                </span>
                                <button
                                  type="button"
                                  title="Copy invite link"
                                  onClick={async () => {
                                    const link = `${window.location.origin}/?ref=${user.referral_code}`;
                                    try {
                                      await navigator.clipboard.writeText(link);
                                      setCopyFeedback('Invite link copied.');
                                      setTimeout(() => setCopyFeedback(null), 2000);
                                    } catch {}
                                  }}
                                  className="p-1 rounded-md bg-white/5 hover:bg-white/15 text-canvas/60 hover:text-white transition-colors"
                                >
                                  <CopyIcon className="h-3 w-3" />
                                </button>
                              </div>

                              <div className="flex items-center gap-1 text-xs">
                                {user.referrals_count > 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedUserForDetail(user)}
                                    className="text-emerald-400 font-bold hover:underline flex items-center gap-1 text-xs"
                                  >
                                    <span>{user.referrals_count} {user.referrals_count === 1 ? 'referral' : 'referrals'}</span>
                                    <span className="text-[10px] text-canvas/50">({user.referrals_count * 1} tokens earned)</span>
                                  </button>
                                ) : (
                                  <span className="text-canvas/40 text-xs">0 referrals</span>
                                )}
                              </div>

                              {user.referred_by && (
                                <span className="text-[10px] text-canvas/40">
                                  Invited by: <span className="font-mono text-canvas/60">{user.referred_by}</span>
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Stories Created Column */}
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-bold text-sm text-white">
                                {user.stories_count} {user.stories_count === 1 ? 'story' : 'stories'}
                              </span>
                              <span className="text-[11px] text-canvas/50">
                                {user.published_stories_count} published to archive
                              </span>
                            </div>
                          </td>

                          {/* Tokens Column */}
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 text-xs font-mono font-bold text-yellow-400">
                                <CoinsIcon className="h-3 w-3" />
                                <span>{user.token_balance}</span>
                              </div>
                              <button
                                type="button"
                                title="Adjust balance"
                                onClick={() => {
                                  setTokenAdjustUser(user);
                                  setTokenDelta(1);
                                }}
                                className="rounded-full bg-white/10 hover:bg-crier hover:text-white px-3 py-1 text-xs font-semibold transition-all active:scale-95 text-canvas/80"
                              >
                                Adjust
                              </button>
                            </div>
                          </td>

                          {/* Signed Up Column */}
                          <td className="px-4 py-4 whitespace-nowrap text-xs text-canvas/60">
                            {new Date(user.created_at).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </td>

                          {/* Actions Column */}
                          <td className="px-5 py-4 whitespace-nowrap text-right">
                            <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `user-${user.id}` ? null : `user-${user.id}`)}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                                title="Options"
                              >
                                <MoreVerticalIcon className="h-4 w-4" />
                              </button>

                              {openRowActionMenuId === `user-${user.id}` && (
                                <div className="absolute right-0 top-9 z-30 w-48 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      setSelectedUserForDetail(user);
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors text-left"
                                  >
                                    <EyeIcon className="h-3.5 w-3.5 text-criersoft" />
                                    <span>Inspect Profile</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      triggerSendMessage(user.email, 'users');
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                  >
                                    <MailIcon className="h-3.5 w-3.5 text-criersoft" />
                                    <span>Send Message</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      setTokenAdjustUser(user);
                                      setTokenDelta(1);
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-yellow-400 hover:bg-yellow-500/10 transition-colors text-left"
                                  >
                                    <CoinsIcon className="h-3.5 w-3.5 text-yellow-400" />
                                    <span>Adjust Token Balance</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      setBillingReason('');
                                      const defaultTokens = Math.min(3, Math.max(1, user.token_balance || 1));
                                      setAdminBillingModal({
                                        type: 'refund_tokens',
                                        id: user.id,
                                        email: user.email,
                                        name: user.name,
                                        amount: defaultTokens === 3 ? 3000 : defaultTokens * 1500,
                                        tokensToDeduct: defaultTokens,
                                        currentTokens: user.token_balance || 0,
                                      });
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                                  >
                                    <CornerDownLeftIcon className="h-3.5 w-3.5 text-rose-400" />
                                    <span>Refund Token Purchase</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={async () => {
                                      setOpenRowActionMenuId(null);
                                      const link = `${window.location.origin}/?ref=${user.referral_code}`;
                                      try {
                                        await navigator.clipboard.writeText(link);
                                        setCopyFeedback('Invite link copied.');
                                        setTimeout(() => setCopyFeedback(null), 2000);
                                      } catch {}
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/70 hover:bg-white/10 transition-colors text-left"
                                  >
                                    <CopyIcon className="h-3.5 w-3.5" />
                                    <span>Copy Invite Link</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 1.5: INBOX & READER CORRESPONDENCE */}
        {activeTab === 'inbox' && (
          <section className="space-y-6 animate-in fade-in duration-200">
            {/* Inbox Header & Summary */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-tight text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Editorial Desk Inbox
                  </h2>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[11px] font-mono text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-canvas/60 mt-1 max-w-2xl">
                  Messages from readers in one place: replies to your newsletters, notes from the contact form and story feedback.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => triggerSendMessage('', 'inbox_reply')}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <SendIcon className="h-3.5 w-3.5 text-criersoft" />
                  <span>New Message</span>
                </button>
                <button
                  type="button"
                  onClick={() => exportCsv('towncrier-inbox-messages', filteredInboxMessages)}
                  disabled={filteredInboxMessages.length === 0}
                  className="flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-canvas px-4 py-2 text-xs font-semibold transition-all border border-white/5 shadow-sm"
                >
                  <ArrowDownToLineIcon className="h-3.5 w-3.5 text-criersoft" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Filter Pills & Live Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setInboxFilter('all')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inboxFilter === 'all'
                      ? 'bg-crier text-white shadow-md'
                      : 'bg-white/5 text-canvas/70 hover:bg-white/10 hover:text-canvas'
                  }`}
                >
                  All ({inboxMessages.length})
                </button>

                <button
                  type="button"
                  onClick={() => setInboxFilter('unread')}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inboxFilter === 'unread'
                      ? 'bg-signal text-white shadow-md'
                      : 'bg-white/5 text-canvas/70 hover:bg-white/10 hover:text-canvas'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-signal" />
                  Unread ({unreadInboxCount})
                </button>

                <button
                  type="button"
                  onClick={() => setInboxFilter('email_reply')}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inboxFilter === 'email_reply'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-white/5 text-purple-300 hover:bg-white/10'
                  }`}
                >
                  <CornerDownLeftIcon className="h-3 w-3" />
                  Email Replies ({emailRepliesCount})
                </button>

                <button
                  type="button"
                  onClick={() => setInboxFilter('direct_message')}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inboxFilter === 'direct_message'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white/5 text-blue-300 hover:bg-white/10'
                  }`}
                >
                  <GlobeIcon className="h-3 w-3" />
                  Direct Messages ({directMessagesCount})
                </button>


                <button
                  type="button"
                  onClick={() => setInboxFilter('starred')}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inboxFilter === 'starred'
                      ? 'bg-amber-500 text-ink font-bold shadow-md'
                      : 'bg-white/5 text-canvas/70 hover:bg-white/10 hover:text-canvas'
                  }`}
                >
                  <StarIcon className="h-3 w-3 fill-amber-400 text-amber-400" />
                  Starred ({starredInboxCount})
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-72">
                <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-canvas/40" />
                <input
                  type="text"
                  value={inboxSearch}
                  onChange={(e) => setInboxSearch(e.target.value)}
                  placeholder="Search sender or message…"
                  className="w-full rounded-full bg-white/10 border border-white/10 pl-9 pr-8 py-1.5 text-xs text-canvas placeholder:text-canvas/40 focus:outline-none focus:ring-2 focus:ring-crier"
                />
                {inboxSearch && (
                  <button
                    type="button"
                    onClick={() => setInboxSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-canvas/40 hover:text-canvas"
                  >
                    <XIcon className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Master-Detail Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] border border-white/10 bg-[#0C1017] overflow-hidden h-[620px] sm:h-[680px] lg:h-[calc(100vh-220px)] min-h-[520px] max-h-[760px] shadow-2xl">
              {/* Left Column: Message List */}
              <div className="lg:col-span-5 border-r border-white/10 flex flex-col h-full overflow-hidden bg-[#0B0E14]">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-canvas/50">
                    {filteredInboxMessages.length} message{filteredInboxMessages.length === 1 ? '' : 's'}
                  </span>
                  <span className="text-[10px] text-canvas/40">
                    Click a message to read and reply
                  </span>
                </div>

                <div onWheel={(e) => e.stopPropagation()} className="flex-1 overflow-y-auto overscroll-contain divide-y divide-white/5 pb-24 sm:pb-32">
                  {filteredInboxMessages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center text-canvas/50 space-y-3">
                      <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-canvas/30">
                        <InboxIcon className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-semibold text-canvas/70">No messages found</p>
                      <p className="text-xs text-canvas/40 max-w-xs">
                        {inboxSearch
                          ? `Nothing matches "${inboxSearch}". Try another search.`
                          : 'No messages here yet.'}
                      </p>
                    </div>
                  ) : (
                    filteredInboxMessages.map((msg) => {
                      const isSelected = selectedInboxMessage?.id === msg.id;
                      const isUnread = msg.status === 'unread';

                      return (
                        <div
                          key={msg.id}
                          onClick={() => handleSelectMessage(msg)}
                          className={`group relative p-4 transition-all cursor-pointer text-left ${
                            isSelected
                              ? 'bg-white/[0.08] border-l-4 border-l-crier shadow-inner'
                              : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            {/* Type Pill */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {msg.message_type === 'email_reply' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 px-2 py-0.5 text-[10px] font-medium">
                                  <CornerDownLeftIcon className="h-2.5 w-2.5" />
                                  Email Reply
                                </span>
                              )}
                              {msg.message_type === 'direct_message' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 px-2 py-0.5 text-[10px] font-medium">
                                  <GlobeIcon className="h-2.5 w-2.5" />
                                  Direct Note
                                </span>
                              )}
                              {msg.message_type === 'story_feedback' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 px-2 py-0.5 text-[10px] font-medium">
                                  <BookOpenIcon className="h-2.5 w-2.5" />
                                  Story Note
                                </span>
                              )}

                              {msg.status === 'replied' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 text-[9px] font-mono">
                                  <CheckCircle2Icon className="h-2.5 w-2.5" />
                                  Replied
                                </span>
                              )}
                            </div>

                            {/* Unread dot & Star button */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              {isUnread && (
                                <span
                                  title="Unread message"
                                  className="h-2 w-2 rounded-full bg-signal shadow-sm shadow-signal/60 animate-pulse"
                                />
                              )}
                              <button
                                type="button"
                                title={msg.starred ? 'Unstar message' : 'Star message'}
                                onClick={(e) => handleToggleStar(msg.id, Boolean(msg.starred), e)}
                                className="p-1 text-canvas/40 hover:text-amber-400 transition-colors"
                              >
                                <StarIcon
                                  className={`h-3.5 w-3.5 ${
                                    msg.starred ? 'fill-amber-400 text-amber-400' : ''
                                  }`}
                                />
                              </button>
                            </div>
                          </div>

                          {/* Sender Row */}
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span
                              className={`font-tight font-bold text-sm truncate ${
                                isUnread ? 'text-white' : 'text-canvas/90'
                              }`}
                            >
                              {msg.sender_name || 'Anonymous Reader'}
                            </span>
                            <span className="text-[10px] font-mono text-canvas/40 shrink-0">
                              {new Date(msg.created_at).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                              })}
                            </span>
                          </div>

                          {/* Subject */}
                          <p
                            className={`mt-1 text-xs truncate ${
                              isUnread ? 'font-semibold text-canvas' : 'text-canvas/75'
                            }`}
                          >
                            {msg.subject || '(No subject)'}
                          </p>

                          {/* Snippet */}
                          <p className="mt-1 text-[11px] text-canvas/50 line-clamp-2 leading-relaxed">
                            {parseEmailReply(msg.content).replyBody || cleanEmailSnippet(msg.content)}
                          </p>

                          {/* Replies Counter Footer */}
                          {msg.replies && msg.replies.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-1.5 text-[10px] font-mono text-criersoft">
                              <ReplyIcon className="h-3 w-3" />
                              <span>
                                {msg.replies.length} repl{msg.replies.length === 1 ? 'y' : 'ies'} sent
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                  {/* End clearance spacer so bottom list item is 100% visible with breathing room */}
                  <div className="h-10 shrink-0" aria-hidden="true" />
                </div>
              </div>

              {/* Right Column: Message Detail & Conversation View */}
              <div className="lg:col-span-7 flex flex-col h-full overflow-hidden bg-[#0F131C]">
                {!selectedInboxMessage ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-canvas/40 space-y-3">
                    <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 text-canvas/30">
                      <TowncrierMark className="h-8 w-8 text-canvas/30" />
                    </span>
                    <h3 className="font-tight text-xl font-bold text-canvas/70">No Message Selected</h3>
                    <p className="text-xs text-canvas/40 max-w-sm">
                      Pick a message on the left to read it and reply.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* Top Detail Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
                      <div className="flex items-center gap-2">
                        {/* Primary Reply Button */}
                        <button
                          type="button"
                          onClick={() => handleOpenReply(selectedInboxMessage)}
                          className="flex items-center gap-2 rounded-full bg-crier hover:bg-crier/90 text-white font-semibold text-xs px-4 py-2 shadow-md hover:shadow-crier/25 active:scale-95 transition-all"
                        >
                          <ReplyIcon className="h-3.5 w-3.5" />
                          <span>Reply to {selectedInboxMessage.sender_name?.split(' ')[0] || 'Reader'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStar(selectedInboxMessage.id, Boolean(selectedInboxMessage.starred))
                          }
                          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border transition-colors ${
                            selectedInboxMessage.starred
                              ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                              : 'bg-white/5 border-white/10 text-canvas/70 hover:text-white'
                          }`}
                        >
                          <StarIcon
                            className={`h-3.5 w-3.5 ${
                              selectedInboxMessage.starred ? 'fill-amber-400 text-amber-400' : ''
                            }`}
                          />
                          <span>{selectedInboxMessage.starred ? 'Starred' : 'Star'}</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {/* Toggle Read/Unread */}
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStatus(
                              selectedInboxMessage.id,
                              selectedInboxMessage.status === 'unread' ? 'read' : 'unread'
                            )
                          }
                          className="flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs text-canvas/70 hover:text-canvas border border-white/10 transition-colors"
                        >
                          {selectedInboxMessage.status === 'unread' ? (
                            <>
                              <EyeIcon className="h-3.5 w-3.5" />
                              <span>Mark Read</span>
                            </>
                          ) : (
                            <>
                              <EyeOffIcon className="h-3.5 w-3.5" />
                              <span>Mark Unread</span>
                            </>
                          )}
                        </button>

                        {/* Archive Toggle */}
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStatus(
                              selectedInboxMessage.id,
                              selectedInboxMessage.status === 'archived' ? 'read' : 'archived'
                            )
                          }
                          title={selectedInboxMessage.status === 'archived' ? 'Unarchive' : 'Archive'}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                            selectedInboxMessage.status === 'archived'
                              ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                              : 'bg-white/5 border-white/10 text-canvas/60 hover:text-canvas'
                          }`}
                        >
                          <ArchiveIcon className="h-3.5 w-3.5" />
                        </button>

                        {/* Delete Message */}
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmInbox(selectedInboxMessage)}
                          title="Delete message"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 text-canvas/60 hover:bg-rose-500/20 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
                        >
                          <Trash2Icon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Scrollable Conversation Body */}
                    <div onWheel={(e) => e.stopPropagation()} className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6 pb-28 sm:pb-36">
                      {/* Context Origin Banner */}
                      <div
                        className={`rounded-2xl p-3.5 sm:p-4 text-xs border flex items-start gap-3 ${
                          selectedInboxMessage.message_type === 'email_reply'
                            ? 'bg-purple-950/30 border-purple-500/30 text-purple-200'
                            : selectedInboxMessage.message_type === 'direct_message'
                            ? 'bg-blue-950/30 border-blue-500/30 text-blue-200'
                            : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
                        }`}
                      >
                        <span className="shrink-0 mt-0.5">
                          {selectedInboxMessage.message_type === 'email_reply' ? (
                            <CornerDownLeftIcon className="h-4 w-4 text-purple-400" />
                          ) : selectedInboxMessage.message_type === 'direct_message' ? (
                            <GlobeIcon className="h-4 w-4 text-blue-400" />
                          ) : (
                            <BookOpenIcon className="h-4 w-4 text-amber-400" />
                          )}
                        </span>
                        <div className="flex-1">
                          <p className="font-semibold text-white">
                            {selectedInboxMessage.message_type === 'email_reply'
                              ? 'Reader replied to a newsletter'
                              : selectedInboxMessage.message_type === 'direct_message'
                              ? 'Sent through the website contact form'
                              : 'Feedback on a story'}
                          </p>
                          <p className="mt-0.5 opacity-80 leading-relaxed font-mono text-[11px]">
                            {selectedInboxMessage.source_context ||
                              (selectedInboxMessage.message_type === 'email_reply'
                                ? 'Towncrier newsletter'
                                : 'Website contact form')}
                          </p>
                        </div>
                      </div>

                      {/* Header Title & Sender Profile */}
                      <div>
                        <h2 className="font-tight text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                          {selectedInboxMessage.subject || '(Untitled reader message)'}
                        </h2>

                        <div className="mt-4 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-gradient-to-br from-crier to-[#0F131C] text-white font-tight font-bold text-base shrink-0 shadow-md">
                              {(selectedInboxMessage.sender_name || 'R')[0]?.toUpperCase()}
                            </span>
                            <div className="min-w-0">
                              <p className="font-tight text-sm sm:text-base font-bold text-white truncate">
                                {selectedInboxMessage.sender_name || 'Anonymous Reader'}
                              </p>
                              <a
                                href={`mailto:${selectedInboxMessage.sender_email}`}
                                className="text-xs text-criersoft hover:underline truncate block"
                              >
                                {selectedInboxMessage.sender_email}
                              </a>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-xs font-mono text-canvas/50">
                              {new Date(selectedInboxMessage.created_at).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </p>
                            <p className="text-[10px] font-mono text-canvas/40 mt-0.5">
                              {new Date(selectedInboxMessage.created_at).toLocaleTimeString('en-GB', {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Original Message Text Card */}
                      {(() => {
                        const { replyBody, quotedChain } = parseEmailReply(selectedInboxMessage.content);
                        const displayMain = replyBody || cleanEmailSnippet(selectedInboxMessage.content);
                        return (
                          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 shadow-sm space-y-4">
                            <div className="text-xs uppercase tracking-wider font-mono font-bold text-canvas/40 flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-criersoft">
                                <MailIcon className="h-3.5 w-3.5" />
                                Reader Message Content
                              </span>
                              <span className="text-[10px] font-normal text-canvas/30">
                                {displayMain.length} characters
                              </span>
                            </div>

                            <p className="text-sm sm:text-base text-white/95 leading-relaxed font-sans whitespace-pre-wrap break-words">
                              {displayMain}
                            </p>

                            {quotedChain && (
                              <div className="pt-3 border-t border-white/10">
                                <button
                                  type="button"
                                  onClick={() => setShowQuotedHistory((prev) => !prev)}
                                  className="inline-flex items-center gap-1.5 text-xs font-mono text-criersoft hover:text-white transition-colors"
                                >
                                  <ChevronDownIcon
                                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                      showQuotedHistory ? 'rotate-180 text-white' : ''
                                    }`}
                                  />
                                  <span>{showQuotedHistory ? 'Hide quoted email thread' : 'Show quoted email thread'}</span>
                                </button>
                                {showQuotedHistory && (
                                  <div className="mt-2.5 rounded-xl bg-black/30 p-3.5 text-xs text-canvas/60 font-mono whitespace-pre-wrap break-words border border-white/5 leading-relaxed">
                                    {quotedChain}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      {/* Threaded Replies (Conversation Chain) */}
                      {selectedInboxMessage.replies && selectedInboxMessage.replies.length > 0 && (
                        <div className="space-y-4 pt-2">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono text-criersoft">
                            <ReplyIcon className="h-3.5 w-3.5" />
                            <span>
                              Your replies ({selectedInboxMessage.replies.length})
                            </span>
                          </div>

                          <div className="space-y-3.5">
                            {selectedInboxMessage.replies.map((rep, idx) => (
                              <div
                                key={idx}
                                className="rounded-2xl border border-crier/30 bg-crier/[0.07] p-5 sm:p-6 text-canvas space-y-3 shadow-md"
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                                  <div className="flex items-center gap-2.5">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-crier text-white font-bold text-xs">
                                      TC
                                    </span>
                                    <div>
                                      <p className="font-tight text-xs font-bold text-white">
                                        {rep.admin_name || 'Towncrier Editor'}
                                      </p>
                                      <p className="text-[10px] font-mono text-canvas/50">
                                        {rep.admin_email}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {rep.template_id && (
                                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-mono text-criersoft">
                                        Template: {rep.template_id}
                                      </span>
                                    )}
                                    <span className="text-[10px] font-mono text-canvas/40">
                                      {new Date(rep.sent_at).toLocaleDateString('en-GB', {
                                        day: 'numeric',
                                        month: 'short',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                      })}
                                    </span>
                                  </div>
                                </div>

                                <p className="font-semibold text-xs text-canvas/90">
                                  Subject: <span className="text-white">{rep.subject}</span>
                                </p>

                                <iframe
                                  sandbox=""
                                  srcDoc={rep.body_html}
                                  title={`Reply: ${rep.subject}`}
                                  className="mt-1 h-64 w-full rounded-lg border-none bg-white"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bottom Quick Reply Banner */}
                      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-crier/10 via-purple-500/10 to-transparent p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="font-tight text-sm sm:text-base font-bold text-white">
                            Send another update or personal note?
                          </p>
                          <p className="text-xs text-canvas/60 mt-0.5">
                            Your reply goes to{' '}
                            <strong className="text-canvas">{selectedInboxMessage.sender_email}</strong> and saved in this thread.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOpenReply(selectedInboxMessage)}
                          className="shrink-0 flex items-center justify-center gap-2 rounded-full bg-crier hover:bg-crier/90 text-white font-semibold text-xs px-5 py-2.5 shadow-md active:scale-95 transition-all"
                        >
                          <ReplyIcon className="h-3.5 w-3.5" />
                          <span>Reply</span>
                        </button>
                      </div>

                      {/* Bottom clearance spacer so quick reply banner is 100% visible with breathing room */}
                      <div className="h-10 sm:h-12 shrink-0" aria-hidden="true" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      
        {/* ========================================================================= */}
        {/* TAB 8: OUTBOX TABLE (Sent Emails & Dispatch Tracking)                      */}
        {/* ========================================================================= */}
        {activeTab === 'outbox' && (
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-tight text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Outbox
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-canvas/60">
                  Every email we've sent, both automatic ones and ones sent by admins.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    setOutboxLoading(true);
                    await getOutboxEmails()
                      .then(setOutboxList)
                      .catch(() => showError("We couldn't refresh the sent emails. Please try again."));
                    setOutboxLoading(false);
                  }}
                  className="rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                  title="Reload the outbox"
                >
                  <RefreshCwIcon className={`h-3.5 w-3.5 ${outboxLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="rounded-full bg-crier hover:bg-crierdeep px-4 py-2 text-xs font-bold text-white transition-all shadow-md flex items-center gap-1.5"
                >
                  <MailIcon className="h-3.5 w-3.5" />
                  <span>New Email</span>
                </button>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Emails' },
                { id: 'welcome', label: 'Welcome / Sign up' },
                { id: 'verification', label: 'Verification OTP' },
                { id: 'receipt', label: 'Token Receipts' },
                { id: 'thank_you', label: 'Donation Thanks' },
                { id: 'reply', label: 'Staff Replies' },
                { id: 'referral', label: 'Referrals' },
                { id: 'dispatch', label: 'Broadcasts' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setOutboxCategoryFilter(cat.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    outboxCategoryFilter === cat.id
                      ? 'bg-crier text-white'
                      : 'bg-white/5 text-canvas/60 hover:text-canvas hover:bg-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Outbox Table */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className={tableScroll}>
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.04] text-[10px] font-mono uppercase tracking-wider text-canvas/50">
                    <tr>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Recipient</th>
                      <th className="px-5 py-3.5">Sent By</th>
                      <th className="px-5 py-3.5">Subject</th>
                      <th className="px-5 py-3.5">Template / Kind</th>
                      <th className="px-5 py-3.5">Sent At</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-canvas/80 font-sans">
                    {outboxList
                      .filter((item) => {
                        const matchesCategory =
                          outboxCategoryFilter === 'all' || item.category === outboxCategoryFilter;
                        const q = searchQuery.toLowerCase().trim();
                        const matchesSearch =
                          !q ||
                          item.recipient_email?.toLowerCase().includes(q) ||
                          item.admin_name?.toLowerCase().includes(q) ||
                          item.subject?.toLowerCase().includes(q) ||
                          item.template_name?.toLowerCase().includes(q);
                        return matchesCategory && matchesSearch;
                      })
                      .map((item) => (
                        <tr key={item.id} onClick={() => setSelectedOutboxEmail(item)} className="cursor-pointer hover:bg-white/[0.05] transition-colors">
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold ${
                                item.status === 'failed'
                                  ? 'bg-red-500/10 text-red-400'
                                  : item.status === 'queued'
                                    ? 'bg-amber-500/10 text-amber-300'
                                    : 'bg-emerald-500/10 text-emerald-400'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  item.status === 'failed' ? 'bg-red-400' : item.status === 'queued' ? 'bg-amber-300' : 'bg-emerald-400'
                                }`}
                              />
                              {item.status || 'sent'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-white">{item.recipient_name || item.recipient_email.split('@')[0]}</p>
                            <p className="font-mono text-[11px] text-canvas/50">{item.recipient_email}</p>
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            {(() => {
                              const senderInfo = resolveOutboxSenderInfo(item);
                              return senderInfo.isAutomated ? (
                                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-1">
                                  <SparklesIcon className="h-3 w-3 text-amber-400 shrink-0" />
                                  <span className="font-mono text-[11px] font-semibold text-amber-300">
                                    {senderInfo.label}
                                  </span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5">
                                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crier/20 text-criersoft font-bold text-[10px] shrink-0">
                                    {senderInfo.label[0]}
                                  </span>
                                  <span className="font-medium text-white truncate max-w-[140px]">
                                    Sent by {senderInfo.label}
                                  </span>
                                </div>
                              );
                            })()}
                          </td>
                          <td className="px-5 py-3.5 max-w-xs truncate">
                            <p className="font-medium text-white truncate">{item.subject}</p>
                            {item.body_preview && (
                              <p className="text-[11px] text-canvas/40 truncate mt-0.5">
                                {cleanEmailSnippet(item.body_preview, 100)}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            <span
                              className="inline-block max-w-[140px] truncate rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-mono text-criersoft align-middle"
                              title={item.template_name || item.template_id || 'Direct'}
                            >
                              {item.template_name || item.template_id || 'Direct'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap font-mono text-[11px] text-canvas/50">
                            {item.created_at ? new Date(item.created_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Recently'}
                          </td>
                          <td className="px-5 py-3.5 text-right whitespace-nowrap">
                            <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                onClick={() => setOpenRowActionMenuId(openRowActionMenuId === `out-${item.id}` ? null : `out-${item.id}`)}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-canvas/80 hover:text-white transition-colors"
                                title="Options"
                              >
                                <MoreVerticalIcon className="h-4 w-4" />
                              </button>

                              {openRowActionMenuId === `out-${item.id}` && (
                                <div className="absolute right-0 top-9 z-30 w-44 rounded-2xl border border-white/10 bg-[#141A28] p-1.5 shadow-2xl backdrop-blur-md">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      setSelectedOutboxEmail(item);
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors text-left"
                                  >
                                    <EyeIcon className="h-3.5 w-3.5 text-criersoft" />
                                    <span>View Details</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      handleCopyEmail(item.recipient_email);
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-canvas/80 hover:bg-white/10 transition-colors text-left"
                                  >
                                    <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                                    <span>Copy Recipient</span>
                                  </button>

                                  <div className="my-1 border-t border-white/10" />

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenRowActionMenuId(null);
                                      setConfirmDialog({
                                        title: 'Delete this email record?',
                                        description: (
                                          <span>
                                            Delete the record of <strong className="text-white">"{item.subject}"</strong> sent to <strong className="text-white">{item.recipient_email}</strong>? It will be removed from the outbox. The email itself has already been sent.
                                          </span>
                                        ),
                                        confirmLabel: 'Delete Record',
                                        confirmVariant: 'danger',
                                        onConfirm: async () => {
                                          if (item.id) await deleteOutboxEmail(item.id);
                                          setOutboxList((prev) => prev.filter((m) => m.id !== item.id));
                                        },
                                      });
                                    }}
                                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                                  >
                                    <Trash2Icon className="h-3.5 w-3.5 text-rose-400" />
                                    <span>Delete Record</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    {outboxList.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-14 text-center">
                          <div className="flex flex-col items-center justify-center space-y-3">
                            <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-canvas/40">
                              <MailIcon className="h-5 w-5" />
                            </div>
                            <p className="text-sm font-semibold text-white">No emails sent yet</p>
                            <p className="text-xs text-canvas/50 max-w-sm">
                              Every email you send, and every automatic email, will show up here.
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Outbox Detail Preview Modal */}
            {selectedOutboxEmail && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in"
                onClick={() => setSelectedOutboxEmail(null)}
              >
                <div
                  className="w-full max-w-lg rounded-3xl bg-[#0F131C] border border-white/15 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Pinned Top-Right Close X Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedOutboxEmail(null)}
                    className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
                    title="Close"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>

                  {/* Pinned Header */}
                  <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-center gap-2.5">
                    <MailIcon className="h-5 w-5 text-criersoft" />
                    <h4 className="font-tight text-lg font-bold text-white">Outbox Email Record</h4>
                  </div>

                  {/* Scrollable Body Content */}
                  <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto no-scrollbar text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3">
                        <p className="text-[10px] font-mono uppercase text-canvas/40">Recipient</p>
                        <p className="font-semibold text-white mt-0.5 truncate select-all">{selectedOutboxEmail.recipient_email}</p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3">
                        <p className="text-[10px] font-mono uppercase text-canvas/40">Sent By / Trigger</p>
                        <p className="font-semibold text-white mt-0.5 truncate">
                          {(() => {
                            const info = resolveOutboxSenderInfo(selectedOutboxEmail);
                            return info.isAutomated ? info.label : `Sent by ${info.label}`;
                          })()}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3">
                      <p className="text-[10px] font-mono uppercase text-canvas/40">Subject</p>
                      <p className="font-semibold text-white mt-0.5">{selectedOutboxEmail.subject}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3">
                        <p className="text-[10px] font-mono uppercase text-canvas/40">Template ID</p>
                        <p className="font-mono text-criersoft font-semibold mt-0.5">{selectedOutboxEmail.template_id}</p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3">
                        <p className="text-[10px] font-mono uppercase text-canvas/40">Delivery Status</p>
                        <p
                          className={`font-mono font-semibold mt-0.5 ${
                            selectedOutboxEmail.status === 'delivered'
                              ? 'text-emerald-400'
                              : selectedOutboxEmail.status === 'failed'
                                ? 'text-red-400'
                                : selectedOutboxEmail.status === 'queued'
                                  ? 'text-amber-300'
                                  : 'text-canvas/70'
                          }`}
                        >
                          {selectedOutboxEmail.status}
                          {(selectedOutboxEmail.attempts ?? 0) > 1 && ` · ${selectedOutboxEmail.attempts} tries`}
                        </p>
                      </div>
                    </div>

                    {selectedOutboxEmail.error && (
                      <p role="alert" className="rounded-2xl bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-300">
                        {selectedOutboxEmail.status === 'queued' ? 'Last try failed, will retry: ' : ''}
                        {selectedOutboxEmail.error}
                      </p>
                    )}

                    {selectedOutboxEmail.body_preview && (
                      <div>
                        <p className="text-[10px] font-mono uppercase text-canvas/40 mb-1.5 font-bold">Message Content</p>
                        <div className="rounded-2xl bg-white/[0.04] p-4 text-canvas/90 font-sans leading-relaxed text-xs whitespace-pre-wrap break-words max-h-60 overflow-y-auto border border-white/5 shadow-inner">
                          {cleanEmailSnippet(selectedOutboxEmail.body_preview)}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
                  <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(selectedOutboxEmail.recipient_email)}
                        className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
                      >
                        <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                        <span>{copyFeedback === selectedOutboxEmail.recipient_email ? 'Copied!' : 'Copy Recipient'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const email = selectedOutboxEmail.recipient_email;
                        setSelectedOutboxEmail(null);
                        triggerSendMessage(email, 'all');
                      }}
                      className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
                    >
                      <SendIcon className="h-3.5 w-3.5" />
                      <span>Send Follow-up Message</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Add New Story Modal */}
      {showAddStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl border border-white/10 bg-ink p-4 sm:p-6 text-canvas shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <BookOpenIcon className="h-5 w-5 text-crier" />
                <h3 className="font-tight text-lg sm:text-xl font-bold">Add New Story</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddStoryModal(false)}
                className="rounded-full p-1.5 text-canvas/50 hover:bg-white/10 hover:text-canvas"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div>
                <label className="block text-canvas/70 font-semibold mb-1">Story Title *</label>
                <input
                  type="text"
                  value={stTitle}
                  onChange={(e) => {
                    setStTitle(e.target.value);
                    setStSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                  }}
                  placeholder="e.g. The Benin Bronze Expedition"
                  className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-1 focus:ring-crier"
                />
              </div>

              <div>
                <label className="block text-canvas/70 font-semibold mb-1">URL Slug</label>
                <input
                  type="text"
                  value={stSlug}
                  onChange={(e) => setStSlug(e.target.value)}
                  placeholder="benin-bronze-expedition"
                  className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs font-mono text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-1 focus:ring-crier"
                />
                <p className="mt-1 text-[11px] text-canvas/50">
                  Web address: <span className="font-mono text-criersoft">/story/{stSlug || 'your-slug'}</span>. Auto-generated from title (letters, numbers, hyphens only).
                </p>
              </div>

              <div>
                <label className="block text-canvas/70 font-semibold mb-1">Hook / One-Liner</label>
                <textarea
                  value={stHook}
                  onChange={(e) => setStHook(e.target.value)}
                  rows={2}
                  placeholder="A short teaser line…"
                  className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-1 focus:ring-crier"
                />
              </div>

              <div>
                <label className="block text-canvas/70 font-semibold mb-1">Summary</label>
                <textarea
                  value={stSummary}
                  onChange={(e) => setStSummary(e.target.value)}
                  rows={3}
                  placeholder="A longer summary of the story…"
                  className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas placeholder:text-canvas/30 focus:outline-none focus:ring-1 focus:ring-crier"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Period / Date</label>
                  <input
                    type="text"
                    value={stPeriod}
                    onChange={(e) => setStPeriod(e.target.value)}
                    placeholder="e.g. Feb 1897"
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  />
                </div>
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Year</label>
                  <input
                    type="number"
                    value={stYear}
                    onChange={(e) => setStYear(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Categories (comma separated)</label>
                  <input
                    type="text"
                    value={stCategory}
                    onChange={(e) => setStCategory(e.target.value)}
                    placeholder="History, People, Events"
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  />
                </div>
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Region</label>
                  <input
                    type="text"
                    value={stRegion}
                    onChange={(e) => setStRegion(e.target.value)}
                    placeholder="Nigeria"
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  />
                </div>
              </div>

              <div>
                <label className="block text-canvas/70 font-semibold mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={stImage}
                  onChange={(e) => setStImage(e.target.value)}
                  placeholder="/images/stories/admin-placeholder.jpg"
                  className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                />
                <MediaUploadButton kind="image" onUploaded={setStImage} onBusyChange={setStUploading} />
                <p className="mt-1 text-[11px] text-canvas/50">
                  Direct web image link (e.g. <span className="text-white/70">https://upload.wikimedia.org/...</span>) or local asset path (e.g. <span className="text-white/70">/images/stories/festac.jpg</span>).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Publication Status</label>
                  <select
                    value={stStatus}
                    onChange={(e) => setStStatus(e.target.value as StoryStatus)}
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  >
                    <option value="draft" className="bg-ink text-canvas">Draft (only you can see it)</option>
                    <option value="in-research" className="bg-ink text-canvas">Coming Soon (teaser for everyone)</option>
                    <option value="published" className="bg-ink text-canvas">Published Immediately</option>
                  </select>
                </div>
                <div>
                  <label className="block text-canvas/70 font-semibold mb-1">Est. Read Time (Mins)</label>
                  <input
                    type="number"
                    value={stReadMinutes}
                    onChange={(e) => setStReadMinutes(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/10 px-4 py-2 text-xs text-canvas focus:outline-none focus:ring-1 focus:ring-crier"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setShowAddStoryModal(false)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-semibold text-canvas transition-colors text-center"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateStory}
                disabled={!stTitle.trim() || stUploading}
                className="rounded-full bg-crier hover:bg-crier/90 disabled:opacity-50 px-6 py-2.5 text-xs font-bold text-white transition-all shadow-lg text-center"
              >
                Create Story
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Confirmation Modal: Publish Story */}
      {publishConfirmStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-emerald-500/30 bg-ink p-6 text-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 text-emerald-400 mb-3">
              <CheckCircle2Icon className="h-7 w-7" />
              <h3 className="font-tight text-xl font-bold">Publish this story?</h3>
            </div>
            <p className="text-sm text-canvas/80 leading-relaxed">
              Publish <strong className="text-white">"{publishConfirmStory.title}"</strong> on Towncrier? Readers will be able to see it straight away.
            </p>

            {/* Newsletter Dispatch Checkbox */}
            <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-3.5 text-left">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={broadcastNewsletterOnPublish}
                  onChange={(e) => setBroadcastNewsletterOnPublish(e.target.checked)}
                  className="mt-0.5 rounded accent-emerald-500 h-4 w-4"
                />
                <div>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <MailIcon className="h-3.5 w-3.5 text-criersoft" />
                    Send newsletter to all active subscribers
                  </span>
                  <p className="text-[11px] text-canvas/60 mt-1 leading-snug">
                    Sends the <em>"Drum roll, please: {publishConfirmStory.title} is live"</em> newsletter to every active subscriber. A story&apos;s newsletter only ever goes out once.
                  </p>
                </div>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={isPublishingLiveStory}
                onClick={() => setPublishConfirmStory(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPublishingLiveStory}
                onClick={handleConfirmPublishEditorialStory}
                className="rounded-full bg-emerald-600 hover:bg-emerald-500 px-6 py-2 text-xs font-bold text-white transition-all shadow-lg flex items-center gap-1.5 disabled:opacity-50"
              >
                {isPublishingLiveStory ? (
                  <>
                    <Loader2Icon className="h-4 w-4 animate-spin" />
                    <span>Publishing…</span>
                  </>
                ) : (
                  <span>Publish Now</span>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Floating Toast Feedback for Story Publishing */}
      {publishFeedbackMsg && (
        <div className="fixed bottom-6 right-6 z-[120] flex items-center gap-3 rounded-2xl bg-[#0c1322] border border-emerald-500/40 px-5 py-3.5 text-xs font-semibold text-emerald-200 shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-3">
          <CheckCircle2Icon className="h-5 w-5 text-emerald-400 shrink-0" />
          <span>{publishFeedbackMsg}</span>
        </div>
      )}

      {/* Confirmation Modal: Delete Story */}
      {deleteConfirmStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-ink p-6 text-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <Trash2Icon className="h-7 w-7" />
              <h3 className="font-tight text-xl font-bold">Delete Story?</h3>
            </div>
            <p className="text-sm text-canvas/80 leading-relaxed">
              Delete <strong className="text-white">"{deleteConfirmStory.title}"</strong>? It will be removed from your story list.
            </p>
            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setDeleteConfirmStory(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDeleteCustomStory(deleteConfirmStory.slug);
                  setDeleteConfirmStory(null);
                }}
                className="rounded-full bg-rose-600 hover:bg-rose-500 px-6 py-2 text-xs font-bold text-white transition-all shadow-lg"
              >
                Delete Story
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {regenerateConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            role="dialog"
            aria-label="Rewrite this draft?"
            className="w-full max-w-md rounded-3xl border border-amber-500/30 bg-ink p-6 text-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 text-amber-400 mb-3">
              <RefreshCwIcon className="h-7 w-7" />
              <h3 className="font-tight text-xl font-bold">Rewrite this draft?</h3>
            </div>
            <p className="text-sm text-canvas/80 leading-relaxed">
              Gangan will write <strong className="text-white">"{regenerateConfirm.title}"</strong> again from scratch. Its chapters,
              images and any edits you made are replaced. This can take a few minutes.
            </p>
            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setRegenerateConfirm(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  regenerateConfirm.run();
                  setRegenerateConfirm(null);
                }}
                className="rounded-full bg-amber-500 hover:bg-amber-400 px-6 py-2 text-xs font-bold text-[#0a0d16] transition-all shadow-lg"
              >
                Rewrite Draft
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Global Command-K Search & Jump Popup Modal (Dark Mode matching Admin) */}
      {showCommandModal && (
        <div
          onClick={() => setShowCommandModal(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 p-3 sm:p-4 pt-10 sm:pt-20 backdrop-blur-md animate-in fade-in duration-200"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-[#0F131C] text-canvas shadow-2xl max-h-[85vh] flex flex-col"
          >
            {/* Modal Input Header */}
            <div className="flex items-center gap-2.5 sm:gap-3 border-b border-white/10 bg-[#141A26] px-3.5 sm:px-5 py-3 sm:py-4 shrink-0">
              <SearchIcon className="h-5 w-5 text-canvas/50 shrink-0" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Search stories, subscribers or pages…"
                className="w-full bg-transparent text-base font-medium text-white placeholder:text-canvas/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCommandModal(false)}
                className="rounded-lg bg-white/10 px-2 py-1 text-xs font-semibold text-canvas/70 hover:bg-white/20 hover:text-white transition-colors"
              >
                Esc
              </button>
            </div>

            {/* Modal Body: JUMP TO or Search Results */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
              {!cmdQuery.trim() ? (
                <div>
                  <p className="px-3 pb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas/40">
                    Jump To
                  </p>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('newsletter');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <MailIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Subscribers</p>
                          <p className="text-xs text-canvas/50">Newsletter Audience ({subscribers.length})</p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('outbox');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <SendIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Outbox</p>
                          <p className="text-xs text-canvas/50">
                            Sent emails ({outboxList.length})
                          </p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('inbox');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <InboxIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Inbox & Replies</p>
                          <p className="text-xs text-canvas/50">
                            Messages from readers ({inboxMessages.length}
                            {unreadInboxCount > 0 ? `, ${unreadInboxCount} unread` : ''})
                          </p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('users');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <UsersIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Users & Referrals</p>
                          <p className="text-xs text-canvas/50">
                            Registered accounts ({adminUsers.length})
                          </p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('requests');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <NewspaperIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Story Requests</p>
                          <p className="text-xs text-canvas/50">Patron proposals ({requests.length})</p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('donations');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <HeartHandshakeIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Donations & Gifts</p>
                          <p className="text-xs text-canvas/50">Recorded contributions ({donations.length})</p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('user_stories');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <SparklesIcon className="h-5 w-5 text-criersoft" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Community & AI Stories</p>
                          <p className="text-xs text-canvas/50">User-generated & drafts ({userStories.length})</p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('stories');
                        setShowCommandModal(false);
                      }}
                      className="group flex w-full items-center justify-between rounded-2xl p-3 text-left transition-colors hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-canvas group-hover:bg-crier group-hover:text-white transition-colors">
                          <BookOpenIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">Editorial Stories</p>
                          <p className="text-xs text-canvas/50">Curated Archive ({storiesList.length})</p>
                        </div>
                      </div>
                      <span className="text-canvas/30 group-hover:text-crier group-hover:translate-x-0.5 transition-all">→</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Results: Community Stories */}
                  {userStories.filter(
                    (s) =>
                      s.title.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                      s.slug.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                      (s.author_name && s.author_name.toLowerCase().includes(cmdQuery.toLowerCase()))
                  ).length > 0 && (
                    <div>
                      <p className="px-3 pb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-criersoft">
                        Community & AI Stories
                      </p>
                      {userStories
                        .filter(
                          (s) =>
                            s.title.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                            s.slug.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                            (s.author_name && s.author_name.toLowerCase().includes(cmdQuery.toLowerCase()))
                        )
                        .slice(0, 3)
                        .map((story) => (
                          <a
                            key={story.slug}
                            href={`/story/${story.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setShowCommandModal(false)}
                            className="flex items-center justify-between rounded-2xl p-3 text-left hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                          >
                            <div className="pr-4">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-white">{story.title}</p>
                                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${story.status === 'published' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-canvas/70'}`}>
                                  {story.status}
                                </span>
                              </div>
                              <p className="text-xs text-canvas/60 line-clamp-1">By {story.author_name}</p>
                            </div>
                            <span className="text-xs font-semibold text-criersoft shrink-0">Preview →</span>
                          </a>
                        ))}
                    </div>
                  )}

                  {/* Results: Editorial Stories */}
                  {storiesList.filter(
                    (s) =>
                      s.title.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                      s.hook.toLowerCase().includes(cmdQuery.toLowerCase())
                  ).length > 0 && (
                    <div>
                      <p className="px-3 pb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas/40">
                        Editorial Stories
                      </p>
                      {storiesList
                        .filter(
                          (s) =>
                            s.title.toLowerCase().includes(cmdQuery.toLowerCase()) ||
                            s.hook.toLowerCase().includes(cmdQuery.toLowerCase())
                        )
                        .slice(0, 4)
                        .map((story) => (
                          <a
                            key={story.slug}
                            href={`/story/${story.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setShowCommandModal(false)}
                            className="flex items-center justify-between rounded-2xl p-3 text-left hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                          >
                            <div className="pr-4">
                              <p className="text-sm font-bold text-white">{story.title}</p>
                              <p className="text-xs text-canvas/60 line-clamp-1">{story.hook}</p>
                            </div>
                            <span className="text-xs font-semibold text-crier shrink-0">View →</span>
                          </a>
                        ))}
                    </div>
                  )}

                  {/* Results: Subscribers */}
                  {subscribers.filter((s) => s.email.toLowerCase().includes(cmdQuery.toLowerCase())).length > 0 && (
                    <div>
                      <p className="px-3 pb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas/40">
                        Subscribers
                      </p>
                      {subscribers
                        .filter((s) => s.email.toLowerCase().includes(cmdQuery.toLowerCase()))
                        .slice(0, 4)
                        .map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              setActiveTab('newsletter');
                              setShowCommandModal(false);
                            }}
                            className="flex w-full items-center justify-between rounded-2xl p-3 text-left hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                          >
                            <div className="flex items-center gap-2.5">
                              <MailIcon className="h-4 w-4 text-crier" />
                              <span className="text-sm font-semibold text-white">{sub.email}</span>
                            </div>
                            <span className="text-xs text-canvas/40">Subscriber</span>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Dispatch Desk (Send Message Modal with React Quill & Templates) */}
      <SendMessageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultRecipient={modalRecipient}
        defaultCategory={modalCategory}
        availableRecipients={allRecipientsCombined}
        storyRequests={requests}
        donations={donations}
        senderAdminName={adminName || currentAdminObj?.name || (adminEmail ? adminEmail.split('@')[0] : 'Towncrier Editor')}
      />

      {/* Reply Modal (Dedicated Response Flow for Reader Correspondence) */}
      {replyTargetMessage && (
        <SendMessageModal
          open={replyModalOpen}
          onClose={() => {
            setReplyModalOpen(false);
            setReplyTargetMessage(null);
          }}
          defaultRecipient={replyTargetMessage.sender_email}
          defaultCategory="inbox_reply"
          senderAdminName={adminName || currentAdminObj?.name || (adminEmail ? adminEmail.split('@')[0] : 'Towncrier Editor')}
          replyToMessage={{
            id: replyTargetMessage.id,
            senderName: replyTargetMessage.sender_name,
            senderEmail: replyTargetMessage.sender_email,
            subject: replyTargetMessage.subject,
            content: replyTargetMessage.content,
            messageType: replyTargetMessage.message_type as any,
            sourceContext: replyTargetMessage.source_context,
            createdAt: replyTargetMessage.created_at,
          }}
          availableRecipients={allRecipientsCombined}
          storyRequests={requests}
          donations={donations}
          onSentReply={async (reply) => {
            try {
              const updated = await appendInboxReply(replyTargetMessage, {
                admin_name: adminEmail ? adminEmail.split('@')[0] : 'Towncrier Editor',
                admin_email: adminEmail || 'editor@thetowncrier.fyi',
                subject: reply.subject,
                body_html: reply.body_html,
                template_id: reply.template_id,
              });
              setInboxMessages((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
              setSelectedInboxId(updated.id);
              return true;
            } catch {
              return false;
            }
          }}
        />
      )}

      {/* Confirmation Modal: Delete Inbox Message */}
      {deleteConfirmInbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-ink p-6 text-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <Trash2Icon className="h-7 w-7" />
              <h3 className="font-tight text-xl font-bold">Delete Message?</h3>
            </div>
            <p className="text-sm text-canvas/80 leading-relaxed">
              Delete the message from <strong className="text-white">"{deleteConfirmInbox.sender_name}"</strong> ({deleteConfirmInbox.sender_email})? You can't undo this.
            </p>
            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setDeleteConfirmInbox(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteInbox(deleteConfirmInbox.id)}
                disabled={Boolean(inboxActionLoading)}
                className="rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-50 px-6 py-2 text-xs font-bold text-white transition-all shadow-lg"
              >
                {inboxActionLoading ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* User Detail & Referral Inspection Modal */}
        {selectedUserForDetail && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
            onClick={() => setSelectedUserForDetail(null)}
          >
            <div
              className="w-full max-w-xl rounded-3xl bg-ink border border-white/10 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Pinned Top-Right Close X Button */}
              <button
                type="button"
                onClick={() => setSelectedUserForDetail(null)}
                className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
                title="Close"
              >
                <XIcon className="h-4 w-4" />
              </button>

              {/* Pinned Header */}
              <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-start gap-4">
                <img
                  src={selectedUserForDetail.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${selectedUserForDetail.email}`}
                  alt={selectedUserForDetail.name}
                  className="h-14 w-14 rounded-2xl bg-white/10 object-cover border border-white/20 shrink-0"
                />
                <div className="min-w-0 flex-1 pr-8">
                  <div className="flex items-center gap-2">
                    <h3 className="font-tight text-xl font-bold text-white truncate">
                      {selectedUserForDetail.name}
                    </h3>
                    {selectedUserForDetail.status === 'active' ? (
                      <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                        Active Now
                      </span>
                    ) : selectedUserForDetail.status === 'new' ? (
                      <span className="rounded-full bg-blue-500/20 border border-blue-500/30 px-2 py-0.5 text-[10px] font-semibold text-blue-400">
                        New Joiner
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/10 border border-white/10 px-2 py-0.5 text-[10px] font-medium text-canvas/60">
                        Inactive
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-canvas/70 font-mono mt-0.5 truncate select-all">{selectedUserForDetail.email}</p>
                  <p className="text-[11px] text-canvas/40 font-mono mt-0.5">ID: {selectedUserForDetail.id}</p>
                </div>
              </div>

              {/* Scrollable Body Content */}
              <div className="p-5 sm:p-6 space-y-5 flex-1 overflow-y-auto no-scrollbar">
                {/* Stats & Balance Overview */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 text-center">
                    <span className="text-[10px] font-mono uppercase text-canvas/50">Token Balance</span>
                    <p className="font-tight text-xl font-bold text-yellow-400 mt-0.5">
                      {selectedUserForDetail.token_balance}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setTokenAdjustUser(selectedUserForDetail);
                        setTokenDelta(1);
                      }}
                      className="mt-1 text-[10px] text-criersoft hover:underline font-mono"
                    >
                      Adjust balance
                    </button>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 text-center">
                    <span className="text-[10px] font-mono uppercase text-canvas/50">Referrals Made</span>
                    <p className="font-tight text-xl font-bold text-emerald-400 mt-0.5">
                      {selectedUserForDetail.referrals_count}
                    </p>
                    <span className="text-[10px] text-canvas/40">+{selectedUserForDetail.referrals_count} tokens</span>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 text-center">
                    <span className="text-[10px] font-mono uppercase text-canvas/50">Stories Created</span>
                    <p className="font-tight text-xl font-bold text-white mt-0.5">
                      {selectedUserForDetail.stories_count}
                    </p>
                    <span className="text-[10px] text-canvas/40">{selectedUserForDetail.published_stories_count} published</span>
                  </div>
                </div>

                {/* Referral Link & Code Section */}
                <div className="space-y-3 rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      Referral Invitation Link
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      Code: {selectedUserForDetail.referral_code}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl bg-black/40 border border-white/10 p-2">
                    <input
                      type="text"
                      readOnly
                      value={`${window.location.origin}/?ref=${selectedUserForDetail.referral_code}`}
                      className="flex-1 bg-transparent px-2 text-xs font-mono text-canvas select-all focus:outline-none truncate"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        const link = `${window.location.origin}/?ref=${selectedUserForDetail.referral_code}`;
                        try {
                          await navigator.clipboard.writeText(link);
                          setCopyFeedback('Invite link copied.');
                          setTimeout(() => setCopyFeedback(null), 2000);
                        } catch {}
                      }}
                      className="rounded-lg bg-crier hover:bg-crierdeep px-3 py-1.5 text-xs font-bold text-white transition-all shrink-0"
                    >
                      Copy Link
                    </button>
                  </div>

                  {selectedUserForDetail.referred_by && (
                    <p className="text-xs text-canvas/50">
                      This user was invited by referral code: <strong className="text-white font-mono">{selectedUserForDetail.referred_by}</strong>
                    </p>
                  )}
                </div>

                {/* List of Referred Invitees */}
                <div className="space-y-2.5">
                  <h4 className="font-tight text-sm font-bold text-white flex items-center justify-between">
                    <span>People Who Joined With Their Link ({selectedUserForDetail.referrals_count})</span>
                    <span className="text-[10px] font-mono text-canvas/50">Earned +1 token each</span>
                  </h4>

                  {selectedUserForDetail.referred_users && selectedUserForDetail.referred_users.length > 0 ? (
                    <div className="divide-y divide-white/5 rounded-2xl bg-white/[0.03] border border-white/10 max-h-48 overflow-y-auto no-scrollbar">
                      {selectedUserForDetail.referred_users.map((email, i) => (
                        <div key={i} className="flex items-center justify-between p-3 text-xs">
                          <div className="flex items-center gap-2">
                            <UserCheckIcon className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span className="font-mono text-canvas/90">{email}</span>
                          </div>
                          <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-mono font-bold">
                            +1 Token Credited
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-white/10 p-5 text-center text-xs text-canvas/40">
                      No friends have joined using their referral link yet.
                    </div>
                  )}
                </div>
              </div>

              {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
              <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTokenAdjustUser(selectedUserForDetail);
                      setTokenDelta(1);
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-yellow-400/10 hover:bg-yellow-400/20 text-yellow-400 border border-yellow-400/20 px-3.5 py-2 text-xs font-semibold transition-all"
                  >
                    <CoinsIcon className="h-3.5 w-3.5 text-yellow-400" />
                    <span>Adjust Tokens</span>
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      const link = `${window.location.origin}/?ref=${selectedUserForDetail.referral_code}`;
                      try {
                        await navigator.clipboard.writeText(link);
                        setCopyFeedback('Invite link copied.');
                        setTimeout(() => setCopyFeedback(null), 2000);
                      } catch {}
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
                  >
                    <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                    <span>Copy Invite Link</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const u = selectedUserForDetail;
                    setSelectedUserForDetail(null);
                    triggerSendMessage(u.email, 'users');
                  }}
                  className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
                >
                  <SendIcon className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Token Balance Adjust Modal */}
        {tokenAdjustUser && (
          <div
            className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in"
            onClick={() => setTokenAdjustUser(null)}
          >
            <div
              className="w-full max-w-sm rounded-3xl bg-ink border border-white/10 p-6 text-canvas shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-tight text-lg font-bold text-white">Adjust Tokens</h3>
                <button
                  type="button"
                  onClick={() => setTokenAdjustUser(null)}
                  className="text-canvas/50 hover:text-white"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>

              <p className="text-xs text-canvas/60">
                Update token balance for <strong className="text-white">{tokenAdjustUser.name}</strong> ({tokenAdjustUser.email}).
              </p>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center justify-between">
                <span className="text-xs text-canvas/60">Current Balance:</span>
                <span className="font-tight text-lg font-bold text-yellow-400">
                  {tokenAdjustUser.token_balance} tokens
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-canvas/50 mb-1.5">
                  Change by amount (+ or -)
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTokenDelta((d) => d - 1)}
                    className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base flex items-center justify-center"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={tokenDelta}
                    onChange={(e) => setTokenDelta(parseInt(e.target.value) || 0)}
                    className="flex-1 rounded-xl bg-white/10 border border-white/10 py-2 text-center text-sm font-bold text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setTokenDelta((d) => d + 1)}
                    className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <p className="text-[11px] text-canvas/40 mt-1">
                  New balance will be:{' '}
                  <strong className="text-emerald-400 font-bold">
                    {Math.max(0, tokenAdjustUser.token_balance + tokenDelta)} tokens
                  </strong>
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTokenAdjustUser(null)}
                  className="flex-1 rounded-full bg-white/10 hover:bg-white/20 text-canvas py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={tokenAdjustLoading}
                  onClick={() => handleAdjustTokens(tokenAdjustUser.id, Math.max(0, tokenAdjustUser.token_balance + tokenDelta))}
                  className="flex-1 rounded-full bg-crier hover:bg-crierdeep text-white py-2 text-xs font-bold transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  {tokenAdjustLoading ? <Loader2Icon className="h-3.5 w-3.5 animate-spin" /> : null}
                  <span>Save Balance</span>
                </button>
              </div>
            </div>
          </div>
        )}

        
      {/* Subscriber Detail Modal */}
      {selectedSubscriberForDetail && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedSubscriberForDetail(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0F131C] border border-white/10 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Top-Right Close X Button */}
            <button
              type="button"
              onClick={() => setSelectedSubscriberForDetail(null)}
              className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
              title="Close"
            >
              <XIcon className="h-4 w-4" />
            </button>

            {/* Pinned Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-start gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crier/20 text-criersoft border border-crier/30 shrink-0">
                <MailIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1 pr-8">
                <div className="flex items-center gap-2">
                  <h3 className="font-tight text-xl font-bold text-white truncate">
                    Subscriber Details
                  </h3>
                  {selectedSubscriberForDetail.status === 'inactive' ? (
                    <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                      Inactive
                    </span>
                  ) : selectedSubscriberForDetail.status === 'unsubscribed' ? (
                    <span className="rounded-full bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                      Unsubscribed
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-canvas/60 font-mono mt-0.5 truncate select-all">
                  {selectedSubscriberForDetail.email}
                </p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto no-scrollbar text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Email Address</span>
                  <p className="font-semibold text-white mt-1 break-all select-all">{selectedSubscriberForDetail.email}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Date Subscribed</span>
                  <p className="font-semibold text-white mt-1">
                    {new Date(selectedSubscriberForDetail.created_at).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Audience Identifier</span>
                  <p className="font-mono text-xs text-canvas/70 mt-0.5">{selectedSubscriberForDetail.id}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(selectedSubscriberForDetail.id);
                      setCopyFeedback('Subscriber ID copied.');
                      setTimeout(() => setCopyFeedback(null), 2000);
                    } catch {}
                  }}
                  className="flex items-center gap-1 text-[11px] font-semibold text-criersoft hover:text-white transition-colors"
                >
                  <CopyIcon className="h-3 w-3" />
                  <span>Copy ID</span>
                </button>
              </div>
            </div>

            {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
            <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyEmail(selectedSubscriberForDetail.email)}
                  className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
                >
                  <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                  <span>{copyFeedback === selectedSubscriberForDetail.email ? 'Copied!' : 'Copy Email'}</span>
                </button>

                {selectedSubscriberForDetail.status === 'inactive' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const sub = selectedSubscriberForDetail;
                      setConfirmDialog({
                        title: 'Reactivate Subscriber?',
                        description: (
                          <span>
                            Reactivate <strong className="text-white">{sub.email}</strong>? They'll start getting new stories and newsletters again.
                          </span>
                        ),
                        confirmLabel: 'Reactivate Subscriber',
                        confirmVariant: 'primary',
                        onConfirm: async () => {
                          await handleToggleSubscriberStatus(sub.email, 'inactive');
                          setSelectedSubscriberForDetail((prev) => (prev ? { ...prev, status: 'active' } : null));
                        },
                      });
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 px-3.5 py-2 text-xs font-semibold transition-all"
                  >
                    <CheckCircle2Icon className="h-3.5 w-3.5" />
                    <span>Reactivate</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const sub = selectedSubscriberForDetail;
                      setConfirmDialog({
                        title: 'Deactivate Subscriber?',
                        description: (
                          <span>
                            Deactivate <strong className="text-white">{sub.email}</strong>? They won't get newsletters until you reactivate them.
                          </span>
                        ),
                        confirmLabel: 'Deactivate Subscriber',
                        confirmVariant: 'warning',
                        onConfirm: async () => {
                          await handleToggleSubscriberStatus(sub.email, 'active');
                          setSelectedSubscriberForDetail((prev) => (prev ? { ...prev, status: 'inactive' } : null));
                        },
                      });
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 px-3.5 py-2 text-xs font-semibold transition-all"
                  >
                    <AlertCircleIcon className="h-3.5 w-3.5" />
                    <span>Deactivate</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const email = selectedSubscriberForDetail.email;
                  setSelectedSubscriberForDetail(null);
                  triggerSendMessage(email, 'newsletter');
                }}
                className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
              >
                <SendIcon className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Donation Detail Modal */}
      {selectedDonationForDetail && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedDonationForDetail(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0F131C] border border-white/10 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Top-Right Close X Button */}
            <button
              type="button"
              onClick={() => setSelectedDonationForDetail(null)}
              className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
              title="Close"
            >
              <XIcon className="h-4 w-4" />
            </button>

            {/* Pinned Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-start gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                <HeartHandshakeIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1 pr-8">
                <div className="flex items-center gap-2">
                  <h3 className="font-tight text-xl font-bold text-white truncate">
                    Donation Patron Record
                  </h3>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                    Verified
                  </span>
                </div>
                <p className="text-xs text-canvas/60 font-mono mt-0.5 truncate select-all">
                  {selectedDonationForDetail.is_anonymous ? 'Anonymous Patron' : selectedDonationForDetail.email || 'Unlisted Patron'}
                </p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto no-scrollbar text-xs">
              {/* Amount Hero */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">
                <span className="text-[10px] font-mono uppercase text-canvas/50">Contribution Amount</span>
                <p className="font-tight text-3xl font-bold text-white mt-1">
                  ₦{Number(selectedDonationForDetail.amount).toLocaleString()}
                </p>
                <span className={`inline-block mt-2 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  selectedDonationForDetail.frequency === 'monthly' ? 'bg-crier/20 text-criersoft border border-crier/30' : 'bg-white/10 text-canvas/80'
                }`}>
                  {selectedDonationForDetail.frequency === 'monthly' ? 'Monthly Recurring Patron' : 'One-time Contribution'}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Payment Reference</span>
                  <p className="font-mono text-white font-semibold mt-1 truncate select-all">
                    {selectedDonationForDetail.payment_ref || 'TC-DIRECT'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Date & Time</span>
                  <p className="font-semibold text-white mt-1">
                    {new Date(selectedDonationForDetail.created_at).toLocaleString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
            <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {selectedDonationForDetail.email && (
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(selectedDonationForDetail.email!)}
                    className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
                  >
                    <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                    <span>{copyFeedback === selectedDonationForDetail.email ? 'Copied!' : 'Copy Email'}</span>
                  </button>
                )}

                {selectedDonationForDetail.payment_ref && (
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(selectedDonationForDetail.payment_ref!);
                        setCopyFeedback('Payment reference copied.');
                        setTimeout(() => setCopyFeedback(null), 2000);
                      } catch {}
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
                  >
                    <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                    <span>Copy Ref</span>
                  </button>
                )}
              </div>

              {!selectedDonationForDetail.is_anonymous && selectedDonationForDetail.email && (
                <button
                  type="button"
                  onClick={() => {
                    const email = selectedDonationForDetail.email!;
                    setSelectedDonationForDetail(null);
                    triggerSendMessage(email, 'donation');
                  }}
                  className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
                >
                  <SendIcon className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Account Detail Modal */}
      {selectedAdminForDetail && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedAdminForDetail(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0F131C] border border-white/10 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Top-Right Close X Button */}
            <button
              type="button"
              onClick={() => setSelectedAdminForDetail(null)}
              className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
              title="Close"
            >
              <XIcon className="h-4 w-4" />
            </button>

            {/* Pinned Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-start gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crier/20 text-criersoft border border-crier/30 shrink-0">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1 pr-8">
                <div className="flex items-center gap-2">
                  <h3 className="font-tight text-xl font-bold text-white truncate">
                    {selectedAdminForDetail.name || 'Administrator'}
                  </h3>
                  {selectedAdminForDetail.role === 'super_admin' ? (
                    <span className="rounded-full bg-crier/20 border border-crier/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crier">
                      Super Admin
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/10 border border-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-canvas/70">
                      Admin
                    </span>
                  )}
                </div>
                <p className="text-xs text-canvas/60 font-mono mt-0.5 truncate select-all">
                  {selectedAdminForDetail.email}
                </p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto no-scrollbar text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Account Role</span>
                  <p className="font-semibold text-white mt-1">
                    {selectedAdminForDetail.role === 'super_admin' ? 'Super Administrator' : 'Administrator'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Member Since</span>
                  <p className="font-semibold text-white mt-1">
                    {new Date(selectedAdminForDetail.created_at).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Admin ID</span>
                  <p className="font-mono text-xs text-canvas/70 mt-0.5">{selectedAdminForDetail.id}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(selectedAdminForDetail.id);
                      setCopyFeedback('Admin ID copied.');
                      setTimeout(() => setCopyFeedback(null), 2000);
                    } catch {}
                  }}
                  className="flex items-center gap-1 text-[11px] font-semibold text-criersoft hover:text-white transition-colors"
                >
                  <CopyIcon className="h-3 w-3" />
                  <span>Copy ID</span>
                </button>
              </div>
            </div>

            {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
            <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCopyEmail(selectedAdminForDetail.email)}
                className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
              >
                <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                <span>{copyFeedback === selectedAdminForDetail.email ? 'Copied!' : 'Copy Admin Email'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const email = selectedAdminForDetail.email;
                  setSelectedAdminForDetail(null);
                  triggerSendMessage(email, 'all');
                }}
                className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
              >
                <SendIcon className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Story Request Detail Modal */}
      {selectedRequestForDetail && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedRequestForDetail(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0F131C] border border-white/10 text-canvas shadow-2xl relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Top-Right Close X Button */}
            <button
              type="button"
              onClick={() => setSelectedRequestForDetail(null)}
              className="absolute right-5 top-5 z-20 rounded-full p-2 text-canvas/50 hover:bg-white/10 hover:text-white transition-colors"
              title="Close"
            >
              <XIcon className="h-4 w-4" />
            </button>

            {/* Pinned Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 shrink-0 relative flex items-start gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crier/20 text-criersoft border border-crier/30 shrink-0">
                <FileTextIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1 pr-8">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-criersoft font-bold">
                    {selectedRequestForDetail.category || 'General'}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    selectedRequestForDetail.status === 'Published'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : selectedRequestForDetail.status === 'In Research'
                      ? 'bg-amber-500/20 text-amber-400'
                      : selectedRequestForDetail.status === 'Archived'
                      ? 'bg-stone-500/20 text-stone-400'
                      : 'bg-crier/20 text-crier'
                  }`}>
                    {selectedRequestForDetail.status}
                  </span>
                </div>
                <h3 className="font-tight text-xl font-bold text-white mt-1 leading-snug truncate">
                  {selectedRequestForDetail.topic}
                </h3>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto no-scrollbar text-xs">
              {/* Motivation / Context */}
              {selectedRequestForDetail.why && (
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Inquiry & Motivation</span>
                  <p className="text-xs text-canvas/90 leading-relaxed italic border-l-2 border-crier/50 pl-3">
                    "{selectedRequestForDetail.why}"
                  </p>
                </div>
              )}

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Submitted By</span>
                  <p className="font-semibold text-white mt-1 break-all select-all">{selectedRequestForDetail.email}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="text-[10px] font-mono uppercase text-canvas/40 block">Research Fee Contribution</span>
                  <p className="font-semibold text-white mt-1">
                    ₦{Number((selectedRequestForDetail as any).research_fee || 0).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Status Switcher in Modal */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between gap-3">
                <span className="text-canvas/60 font-medium">Update Inquiry Status:</span>
                <select
                  value={selectedRequestForDetail.status}
                  onChange={(e) => {
                    const next = e.target.value as StoryRequestRecord['status'];
                    handleStatusChange(selectedRequestForDetail.id, next);
                    setSelectedRequestForDetail((prev) => prev ? { ...prev, status: next } : null);
                  }}
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white focus:outline-none border border-white/10"
                >
                  <option value="Requested" className="bg-ink text-canvas">Requested</option>
                  <option value="In Research" className="bg-ink text-canvas">In Research</option>
                  <option value="Published" className="bg-ink text-canvas">Published</option>
                  <option value="Archived" className="bg-ink text-canvas">Archived</option>
                </select>
              </div>
            </div>

            {/* Fixed Bottom Action Bar (Always visible without scrolling; Send Message on Right) */}
            <div className="p-4 sm:px-6 sm:py-3.5 border-t border-white/10 bg-[#0F131C] shrink-0 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => selectedRequestForDetail.email && handleCopyEmail(selectedRequestForDetail.email)}
                className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-canvas px-3.5 py-2 text-xs font-semibold transition-all border border-white/5"
              >
                <CopyIcon className="h-3.5 w-3.5 text-canvas/60" />
                <span>{copyFeedback === selectedRequestForDetail.email ? 'Copied!' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const email = selectedRequestForDetail.email;
                  setSelectedRequestForDetail(null);
                  triggerSendMessage(email, 'story_request');
                }}
                className="flex items-center gap-2 rounded-full bg-crier hover:bg-crierdeep text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
              >
                <SendIcon className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Billing & Refund Confirmation Modal */}
      {adminBillingModal && (
        <div
          className="fixed inset-0 z-[170] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => !isProcessingBilling && setAdminBillingModal(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0F141F] p-6 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shrink-0 ${
                    adminBillingModal.type === 'cancel_subscription'
                      ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                      : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                  }`}
                >
                  {adminBillingModal.type === 'cancel_subscription' ? (
                    <XCircleIcon className="h-5 w-5" />
                  ) : (
                    <CornerDownLeftIcon className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-canvas/50">
                    Billing Confirmation
                  </span>
                  <h3 className="font-tight text-lg font-bold">
                    {adminBillingModal.type === 'refund_request'
                      ? 'Refund Requested Story'
                      : adminBillingModal.type === 'refund_donation'
                      ? 'Refund Support Contribution'
                      : adminBillingModal.type === 'cancel_subscription'
                      ? 'Cancel Monthly Subscription'
                      : 'Refund Token Purchase'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                disabled={isProcessingBilling}
                onClick={() => setAdminBillingModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-canvas/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-canvas/80">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-canvas/50">Account / Email</span>
                  <span className="font-semibold text-white">{adminBillingModal.email}</span>
                </div>
                {adminBillingModal.topic && (
                  <div className="flex justify-between gap-2">
                    <span className="text-canvas/50">Requested Topic</span>
                    <span className="font-semibold text-white text-right line-clamp-1">{adminBillingModal.topic}</span>
                  </div>
                )}
                {adminBillingModal.paymentRef && (
                  <div className="flex justify-between gap-2">
                    <span className="text-canvas/50">Payment Ref</span>
                    <span className="font-mono text-criersoft">{adminBillingModal.paymentRef}</span>
                  </div>
                )}
                <div className="flex justify-between gap-2 pt-1 border-t border-white/10">
                  <span className="text-canvas/50">
                    {adminBillingModal.type === 'cancel_subscription' ? 'Monthly Pledge' : 'Refund Amount'}
                  </span>
                  <span className="font-tight text-sm font-bold text-emerald-400">
                    ₦{Number(adminBillingModal.amount || 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {adminBillingModal.type === 'refund_tokens' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-canvas/50 mb-1">
                      Tokens to Deduct (Bal: {adminBillingModal.currentTokens ?? 0})
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={adminBillingModal.currentTokens ?? 99}
                      value={adminBillingModal.tokensToDeduct ?? 1}
                      onChange={(e) => {
                        const tokens = Math.max(0, Number(e.target.value));
                        setAdminBillingModal((prev) =>
                          prev
                            ? {
                                ...prev,
                                tokensToDeduct: tokens,
                                amount: tokens === 3 ? 3000 : tokens === 10 ? 8000 : tokens * 1500,
                              }
                            : null
                        );
                      }}
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-bold text-white focus:border-crier focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-canvas/50 mb-1">
                      Refund Amount (₦)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={adminBillingModal.amount}
                      onChange={(e) =>
                        setAdminBillingModal((prev) =>
                          prev ? { ...prev, amount: Math.max(0, Number(e.target.value)) } : null
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-bold text-white focus:border-crier focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-canvas/50 mb-1">
                  Note or reason (optional, shown on the reader's email receipt)
                </label>
                <input
                  type="text"
                  value={billingReason}
                  onChange={(e) => setBillingReason(e.target.value)}
                  placeholder={
                    adminBillingModal.type === 'cancel_subscription'
                      ? 'e.g. Supporter asked to cancel by email'
                      : 'e.g. Unused tokens, or research topic declined'
                  }
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white placeholder:text-canvas/30 focus:border-crier focus:outline-none"
                />
              </div>

              <p className="text-xs text-canvas/60 leading-relaxed">
                {adminBillingModal.type === 'cancel_subscription'
                  ? "We'll ask Paystack to stop future monthly charges, mark this gift as cancelled and email the supporter a confirmation."
                  : "We'll ask Paystack to refund this payment, mark the record as refunded and email the reader a receipt."}
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={isProcessingBilling}
                onClick={() => setAdminBillingModal(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isProcessingBilling}
                onClick={handleConfirmBillingAction}
                className={`rounded-full px-6 py-2 text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 ${
                  adminBillingModal.type === 'cancel_subscription'
                    ? 'bg-amber-500 hover:bg-amber-400 text-black font-extrabold shadow-amber-500/30'
                    : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30'
                }`}
              >
                {isProcessingBilling && <Loader2Icon className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {adminBillingModal.type === 'cancel_subscription'
                    ? 'Cancel Monthly Gift'
                    : 'Confirm Refund'}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Unified Action Confirmation Dialog (Deactivate, Delete, Remove) */}
      {confirmDialog && (
        <div
          className="fixed inset-0 z-[160] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setConfirmDialog(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-3xl border bg-[#0F141F] p-6 text-white shadow-2xl ${
              confirmDialog.confirmVariant === 'warning'
                ? 'border-amber-500/30'
                : confirmDialog.confirmVariant === 'primary'
                ? 'border-crier/40'
                : 'border-rose-500/30'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              {confirmDialog.confirmVariant === 'warning' ? (
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                  <AlertCircleIcon className="h-5 w-5" />
                </div>
              ) : confirmDialog.confirmVariant === 'primary' ? (
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-crier/20 text-criersoft border border-crier/30 shrink-0">
                  <CheckCircle2Icon className="h-5 w-5 text-criersoft" />
                </div>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 shrink-0">
                  <Trash2Icon className="h-5 w-5" />
                </div>
              )}
              <h3 className="font-tight text-xl font-bold">{confirmDialog.title}</h3>
            </div>
            <div className="text-sm text-canvas/80 leading-relaxed">
              {confirmDialog.description}
            </div>
            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={confirmDialogLoading}
                onClick={() => setConfirmDialog(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-semibold text-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmDialogLoading}
                onClick={async () => {
                  setConfirmDialogLoading(true);
                  try {
                    await confirmDialog.onConfirm();
                  } finally {
                    setConfirmDialogLoading(false);
                    setConfirmDialog(null);
                  }
                }}
                className={`rounded-full px-6 py-2 text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 ${
                  confirmDialog.confirmVariant === 'warning'
                    ? 'bg-amber-500 hover:bg-amber-400 text-black font-extrabold shadow-amber-500/30'
                    : confirmDialog.confirmVariant === 'primary'
                    ? 'bg-crier hover:bg-crierdeep text-white shadow-crier/30'
                    : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30'
                }`}
              >
                {confirmDialogLoading ? <Loader2Icon className="h-3.5 w-3.5 animate-spin" /> : null}
                <span>{confirmDialog.confirmLabel}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Story Studio In-Place Editor */}
      {studioEditorStory && (studioEditorStory as any).aiStoryData && (
        <TemplateStoryEditor
          story={studioEditorStory}
          initialAiStory={(studioEditorStory as any).aiStoryData}
          initialPlan={(studioEditorStory as any).templatePlan}
          requesterEmail={(studioEditorStory as any).requesterEmail}
          requesterName={(studioEditorStory as any).requesterName}
          requestId={(studioEditorStory as any).requestId}
          onSave={handleSaveDraftFromStudio}
          onPublish={handlePublishFromStudio}
          onClose={() => {
            setStudioEditorStory(null);
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.delete('studio');
              return next;
            }, { replace: true });
          }}
        />
      )}
    </div>
  );
}
