import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  CheckIcon,
  CoinsIcon,
  CornerDownLeftIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
  GiftIcon,
  HeartHandshakeIcon,
  LayersIcon,
  Loader2Icon,
  MailIcon,
  MessageSquareIcon,
  MonitorIcon,
  PaperclipIcon,
  PenToolIcon,
  RefreshCwIcon,
  SearchIcon,
  SendIcon,
  Share2Icon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  UserCheckIcon,
  UsersIcon,
  XIcon,
} from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import {
  EMAIL_TEMPLATES,
  REPLY_TEMPLATES,
  EmailAttachment,
  EmailTemplateData,
  MERGE_TAGS,
  escapeHtml,
  queueBroadcast,
  sendEmail,
  EmailTemplate,
} from '../../lib/email';
import { stories } from '../../data/stories';
import { Story } from '../../types/story';
import { DonationRecord, StoryRequestRecord, getUserStoriesFromDb } from '../../lib/data';
import { MergeTag, fillMergeTags } from '../../lib/emailMerge';
import { userMessage } from '../../lib/api';

interface Recipient {
  email: string;
  name?: string;
  /** Only newsletter subscribers count towards "All Active Subscribers". */
  isSubscriber?: boolean;
  status?: 'active' | 'inactive' | 'unsubscribed';
  /** Account values, only for readers with an account; used to show a real reader in the preview. */
  referralCode?: string;
  friendsCount?: number;
  tokensLeft?: number;
}

export interface ReplyToMessageContext {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  content: string;
  messageType: 'email_reply' | 'direct_message';
  sourceContext?: string | null;
  createdAt: string;
}

interface SendMessageModalProps {
  open: boolean;
  onClose: () => void;
  defaultRecipient?: string;
  defaultCategory?: 'all' | 'newsletter' | 'story_request' | 'donation' | 'general' | 'inbox_reply' | 'users' | 'community_stories';
  availableRecipients?: Recipient[];
  replyToMessage?: ReplyToMessageContext | null;
  /** Resolves false when the reply could not be recorded in the inbox. */
  onSentReply?: (reply: { subject: string; body_html: string; template_id: string }) => Promise<boolean>;
  senderAdminName?: string;
  /** Real story requests and donations, so request and donation emails carry their actual details. */
  storyRequests?: StoryRequestRecord[];
  donations?: DonationRecord[];
}

export function SendMessageModal({
  open,
  onClose,
  defaultRecipient = '',
  defaultCategory = 'all',
  availableRecipients = [],
  replyToMessage = null,
  onSentReply,
  senderAdminName = 'Towncrier Editorial',
  storyRequests = [],
  donations = [],
}: SendMessageModalProps) {
  // 2-Step Workflow: 1 = Templates, 2 = Compose & Live Preview
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  // Available stories combining official catalog & published community stories
  const [catalogStories, setCatalogStories] = useState<Story[]>(stories);

  useEffect(() => {
    getUserStoriesFromDb()
      .then((uStories) => {
        const communityMapped: Story[] = uStories
          .filter((us) => us.status === 'published' || (us as any).is_published)
          .map((us) => {
            const sd = us.story_data || {};
            return {
              slug: us.slug,
              title: us.title,
              hook: sd.hook || sd.summary || 'A cultural piece crafted in Towncrier Studio.',
              summary: sd.summary || '',
              period: sd.period || 'Contemporary',
              year: sd.year || 2026,
              categories: sd.categories || ['Community', 'AI Studio'],
              region: (sd.region as any) || 'Nigeria',
              image: sd.image || (us as any).image_url || '/images/stories/mansa-musa-catalan.jpg',
              imageAlt: us.title,
              status: 'published',
              readMinutes: sd.readMinutes || (us as any).read_minutes || 6,
              formats: sd.formats || ['Archival photos', 'Narration'],
              theme: sd.theme || { bg: '#0f131c', fg: '#f1f2f4', accent: '#9db4f0', muted: '#737c90', surface: '#161b26', onAccent: '#0f131c' },
              chapters: sd.chapters || [],
              reads: (us as any).reads_count || 0,
              isNew: true,
              published: 'Community Archive',
            };
          });
        setCatalogStories([...stories, ...communityMapped]);
      })
      .catch(() => {});
  }, []);

  // Template Selection
  const isReplyMode = Boolean(replyToMessage) || defaultCategory === 'inbox_reply';
  const allTemplates = useMemo(() => {
    return isReplyMode ? [...REPLY_TEMPLATES, ...EMAIL_TEMPLATES] : [...EMAIL_TEMPLATES, ...REPLY_TEMPLATES];
  }, [isReplyMode]);

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('welcome-youre-in');
  const [templateCategoryFilter, setTemplateCategoryFilter] = useState<string>('all');

  // Compose States
  const [sendMode, setSendMode] = useState<'individual' | 'all'>('all');
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [emailSearchQuery, setEmailSearchQuery] = useState<string>('');
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Single featured story
  const [selectedStorySlug, setSelectedStorySlug] = useState<string>('night-nigeria-became-independent');
  const [attachStory, setAttachStory] = useState<boolean>(true);

  // Multiple stories (up to 3 for multi-story templates)
  const [multiStorySlugs, setMultiStorySlugs] = useState<[string, string, string]>([
    'night-nigeria-became-independent',
    'festac-77-african-renaissance',
    'aba-women-riot-1929',
  ]);

  // Form fields
  const [subject, setSubject] = useState<string>('');
  const [headline, setHeadline] = useState<string>('');
  const [bodyHtml, setBodyHtml] = useState<string>('');
  const [ctaText, setCtaText] = useState<string>('Read the Full Story →');
  const [attachments, setAttachments] = useState<EmailAttachment[]>([]);

  // Finance / Token fields
  const [financeAmount, setFinanceAmount] = useState<string>('');
  const [tokenCount, setTokenCount] = useState<number | undefined>(undefined);
  const [receiptNumber, setReceiptNumber] = useState<string>('');
  const [selectedDonationId, setSelectedDonationId] = useState<string>('');

  // Story request fields
  const [requestTopic, setRequestTopic] = useState<string>('');
  const [requestCategory, setRequestCategory] = useState<string>('');
  const [requestId, setRequestId] = useState<string>('');
  const selectedRequest = storyRequests.find((r) => r.id === requestId);

  const chooseRequest = (id: string) => {
    const request = storyRequests.find((r) => r.id === id);
    setRequestId(id);
    setRequestTopic(request?.topic || '');
    setRequestCategory(request?.category || '');
  };

  const chooseDonation = (id: string) => {
    const donation = donations.find((d) => d.id === id);
    setSelectedDonationId(id);
    setFinanceAmount(donation ? Number(donation.amount).toLocaleString() : '');
    setReceiptNumber(donation?.payment_ref || '');
  };

  // Preview & Send States
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [previewRecipientEmail, setPreviewRecipientEmail] = useState<string>('');
  const [from, setFrom] = useState<string>('The Towncrier <info@thetowncrier.fyi>');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Active single story object
  const activeStory = useMemo(() => {
    return catalogStories.find((s) => s.slug === selectedStorySlug) || catalogStories[0] || stories[0];
  }, [catalogStories, selectedStorySlug]);

  // Active 3 stories for multi-story templates
  const activeMultiStories = useMemo(() => {
    return multiStorySlugs.map((slug, idx) => {
      const match = catalogStories.find((s) => s.slug === slug);
      return match || catalogStories[idx % catalogStories.length] || stories[0];
    });
  }, [catalogStories, multiStorySlugs]);

  // Selected template object
  const currentTemplate = useMemo(() => {
    return allTemplates.find((t) => t.id === selectedTemplateId) || allTemplates[0];
  }, [allTemplates, selectedTemplateId]);

  // Active subscribers list
  const activeSubscribersList = useMemo(() => {
    return availableRecipients.filter((r) => r.isSubscriber && r.status === 'active');
  }, [availableRecipients]);

  // Filtered dropdown results for individual search
  const filteredRecipients = useMemo(() => {
    const query = emailSearchQuery.toLowerCase().trim();
    return availableRecipients.filter(
      (r) =>
        !selectedEmails.includes(r.email) &&
        (query === '' || r.email.toLowerCase().includes(query) || (r.name && r.name.toLowerCase().includes(query)))
    );
  }, [availableRecipients, emailSearchQuery, selectedEmails]);

  // Click outside to close recipient dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Initialize and align template filter when modal opens
  useEffect(() => {
    if (open) {
      setCurrentStep(1);
      setFeedback(null);
      setSelectedEmails(defaultRecipient ? [defaultRecipient] : []);
      setEmailSearchQuery('');

      if (defaultCategory === 'all') {
        setTemplateCategoryFilter('all');
        setSelectedTemplateId('welcome-youre-in');
      } else if (replyToMessage || defaultCategory === 'inbox_reply') {
        setTemplateCategoryFilter('reply');
        setSelectedTemplateId('admin-direct-reply');
      } else if (defaultCategory === 'story_request') {
        setTemplateCategoryFilter('request');
        setSelectedTemplateId('story-in-the-drum');
      } else if (defaultCategory === 'donation') {
        setTemplateCategoryFilter('thank_you');
        setSelectedTemplateId('donation-thank-you');
      } else if (defaultCategory === 'users') {
        setTemplateCategoryFilter('referral');
        setSelectedTemplateId('bring-a-friend-token');
      } else if (defaultCategory === 'community_stories') {
        setTemplateCategoryFilter('studio');
        setSelectedTemplateId('ai-studio-story-ready');
      } else {
        setTemplateCategoryFilter('dispatch');
        setSelectedTemplateId('talk-of-the-town');
      }

      const person = (replyToMessage?.senderEmail || defaultRecipient || '').toLowerCase();
      const latest = <T extends { email?: string; created_at: string }>(rows: T[]) =>
        person ? [...rows].filter((r) => r.email?.toLowerCase() === person).sort((a, b) => b.created_at.localeCompare(a.created_at))[0] : undefined;
      chooseRequest(latest(storyRequests)?.id || '');
      chooseDonation(latest(donations)?.id || '');

      if (replyToMessage || defaultCategory === 'inbox_reply') {
        const targetEmail = replyToMessage?.senderEmail || defaultRecipient;
        setSelectedEmails(targetEmail ? [targetEmail] : []);
        setSendMode('individual');
        setAttachStory(false);
        const subj = replyToMessage?.subject || 'your message to Towncrier';
        setSubject(subj.startsWith('Re:') ? subj : `Re: ${subj}`);
        setHeadline(`In Response to Your Note: "${replyToMessage?.subject || 'Reader Inquiry'}"`);
        setBodyHtml(
          `<p>Dear ${escapeHtml(replyToMessage?.senderName || 'Reader')},</p><p>Thank you for reaching out to the Towncrier editorial desk regarding <em>"${escapeHtml(replyToMessage?.subject || 'our archive')}"</em>.</p><p>We have carefully reviewed your note and appreciate your engagement with our stories.</p>`
        );
        setCtaText('Visit the Towncrier Archive →');
      } else if (defaultRecipient) {
        setSelectedEmails([defaultRecipient]);
        setSendMode('individual');
      } else {
        setSendMode('all');
      }
    }
  }, [open, defaultRecipient, defaultCategory, replyToMessage]);

  // Sync default fields when template changes
  const handleSelectTemplate = (tmplId: string, autoAdvanceToCompose = false) => {
    setSelectedTemplateId(tmplId);
    const tmpl = allTemplates.find((t) => t.id === tmplId);
    if (!tmpl) return;

    if (tmpl.id === 'welcome-youre-in') {
      setSubject("Welcome to Towncrier — You're in the room");
      setHeadline("Welcome to Towncrier");
      setBodyHtml(
        `<p>You are now plugged into an untold oral and visual archive of Nigerian history. Here is how to dive in, build your personal library, and bring history to life.</p>`
      );
      setCtaText('Start Your First Story →');
    } else if (tmpl.id === 'admin-direct-reply') {
      const origSubj = replyToMessage?.subject || 'Your note to Towncrier';
      setSubject(origSubj.startsWith('Re:') ? origSubj : `Re: ${origSubj}`);
      setHeadline(`In Response to Your Note`);
      setBodyHtml(
        `<p>Thank you for writing to the Towncrier editorial desk. We have reviewed your query and wanted to share direct feedback from our research archive.</p>`
      );
      setCtaText('Visit Towncrier →');
    } else if (tmpl.id === 'donation-thank-you') {
      setSubject('Thank you for keeping the drum beating — Towncrier');
      setHeadline('Thank you for your generous gift');
      setBodyHtml(
        `<p>Your support directly funds archival photo restoration, field interviews, and independent cultural journalism across Nigeria. Every gift keeps our stories independent and freely accessible.</p>`
      );
      setCtaText('Visit Towncrier →');
    } else if (tmpl.id === 'token-receipt') {
      setSubject('Receipt for your Story Tokens');
      setHeadline('Your Tokens Have Landed in the Drum');
      setBodyHtml(
        `<p>Your payment has been confirmed and your story tokens are in your account. You're ready to craft your next cultural piece.</p>`
      );
      setCtaText('Open Gangan AI Studio →');
    } else if (tmpl.id === 'story-in-the-drum') {
      setSubject('Your story request is in the drum — Towncrier');
      setHeadline('Your story request has been received');
      setBodyHtml(
        requestTopic
          ? `<p>We received your request for <strong>"${escapeHtml(requestTopic)}"</strong>. It's now with our research desk.</p>`
          : `<p>We received your story request. It's now with our research desk.</p>`
      );
      setCtaText('Track Your Request →');
    } else if (tmpl.id === 'bring-a-friend-token') {
      setSubject('Invite a friend, get a story token');
      setHeadline('Bring a Friend to the Archive');
      setBodyHtml(
        `<p>Good stories are meant to be shared. Send your personal invite link to a friend. When they join Towncrier with it, you get a free story token.</p>`
      );
      setCtaText('Share Your Referral Code →');
    } else if (tmpl.id === 'ai-studio-story-ready') {
      setSubject('Your custom story is ready — Towncrier AI Studio');
      setHeadline('Your Story Has Been Crafted in the Studio');
      setBodyHtml(
        `<p>The oral records, narrative pacing, and archival imagery for your requested topic have been fully synthesized in Towncrier Studio. Your story is now live for preview.</p>`
      );
      setCtaText('Read Your Created Story →');
    } else {
      setSubject(`New dispatch: ${activeStory.title}`);
      setHeadline(activeStory.title);
      setBodyHtml(
        `<p>${activeStory.hook || activeStory.summary || 'A fresh dispatch has just arrived in the living archive.'}</p>`
      );
      setCtaText('Read the Full Story →');
    }

    if (autoAdvanceToCompose) {
      setCurrentStep(2);
    }
  };

  const handleSingleStoryChange = (slug: string) => {
    setSelectedStorySlug(slug);
    const story = catalogStories.find((s) => s.slug === slug);
    if (story) {
      if (!subject || subject.startsWith('New dispatch:') || subject.startsWith('In response')) {
        setSubject(`New dispatch: ${story.title}`);
      }
      setHeadline(story.title);
      if (story.hook) {
        setBodyHtml(`<p>${story.hook}</p>`);
      }
    }
  };

  const handleMultiStoryChange = (index: 0 | 1 | 2, slug: string) => {
    setMultiStorySlugs((prev) => {
      const next = [...prev] as [string, string, string];
      next[index] = slug;
      return next;
    });
  };

  const handleAddRecipient = (em: string) => {
    const clean = em.trim().toLowerCase();
    if (clean && !selectedEmails.includes(clean)) {
      setSelectedEmails([...selectedEmails, clean]);
    }
    setEmailSearchQuery('');
    setShowDropdown(false);
  };

  const handleRemoveRecipient = (em: string) => {
    setSelectedEmails(selectedEmails.filter((e) => e !== em));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setAttachments([...attachments, { filename: file.name, content: base64 }]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removeAttachment = (idx: number) => {
    setAttachments(attachments.filter((_, i) => i !== idx));
  };

  // {{name}}, {{email}}, {{tokens}} and {{referral_code}} in the body become each reader's own values, filled
  // by the server. The last two come from the reader's account and are empty for readers without one.
  const replaceVariables = (html: string) =>
    html
      .replace(/{{name}}/g, MERGE_TAGS.name)
      .replace(/{{email}}/g, MERGE_TAGS.email)
      .replace(/{{tokens}}/g, MERGE_TAGS.tokensLeft)
      .replace(/{{referral_code}}/g, MERGE_TAGS.referralCode);

  /** Real values for one reader, escaped, to show the preview exactly as that reader will get it. */
  const previewValues = (email: string, origin: string): Partial<Record<MergeTag, string>> => {
    const reader = availableRecipients.find((r) => r.email.toLowerCase() === email.toLowerCase());
    const code = reader?.referralCode;
    return {
      recipient_name: escapeHtml(reader?.name || email.split('@')[0] || 'Reader'),
      recipient_email: escapeHtml(email),
      unsubscribe_url: `${origin}/unsubscribe`,
      referral_code: code ? escapeHtml(code) : undefined,
      referral_url: code ? escapeHtml(`${origin}/?ref=${encodeURIComponent(code)}`) : undefined,
      friends_count: reader?.friendsCount !== undefined && code ? String(reader.friendsCount) : undefined,
      tokens_left: reader?.tokensLeft !== undefined ? String(reader.tokensLeft) : undefined,
    };
  };

  const absoluteImage = (image: string, origin: string) =>
    image.startsWith('http') ? image : `${origin}${image.startsWith('/') ? '' : '/'}${image}`;

  const formatDate = (iso?: string) =>
    (iso ? new Date(iso) : new Date()).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  const senderFirstName = senderAdminName.split(/\s+/)[0];

  const buildTemplateData = (body: string, origin: string): EmailTemplateData => {
    const storyImage = absoluteImage(activeStory.image, origin);
    return {
      storyTitle: attachStory ? activeStory.title : (headline || activeStory.title),
      storyImage,
      storyImageUrl: storyImage,
      storyUrl: attachStory ? `${origin}/story/${activeStory.slug}` : origin,
      storySlug: activeStory.slug,
      storyLocation: activeStory.region || 'Nigeria',
      storyEra: activeStory.period || activeStory.year?.toString() || 'Archive',
      storyDuration: `${activeStory.readMinutes || 6} min`,
      storyChapters: `${activeStory.chapters?.length || 5} chapters`,
      chapters: Array.isArray(activeStory.chapters) && activeStory.chapters.length > 0
        ? activeStory.chapters.map((c: any) => typeof c === 'string' ? c : (c?.title || c?.name || '')).filter(Boolean)
        : undefined,
      readMinutes: attachStory ? (activeStory.readMinutes?.toString() || '6') : '6',
      category: attachStory ? (activeStory.categories?.[0] || 'Dispatch') : (requestCategory || 'Dispatch'),
      headline: headline || activeStory.title,
      bodyHtml: body,
      replyContent: body,
      customBody: body,
      recipientName: MERGE_TAGS.name,
      recipientEmail: MERGE_TAGS.email,
      referralCode: MERGE_TAGS.referralCode,
      referralUrl: MERGE_TAGS.referralUrl,
      friendsCount: MERGE_TAGS.friendsCount,
      tokensLeft: MERGE_TAGS.tokensLeft,
      senderName: senderAdminName,
      senderFullName: senderAdminName,
      senderFirstName,
      amountFormatted: financeAmount || undefined,
      tokenCount,
      priceFormatted: financeAmount || undefined,
      receiptNumber: receiptNumber || undefined,
      ctaText: ctaText || 'Read the Full Story →',
      stories: activeMultiStories.map((st) => ({
        title: st.title,
        image: absoluteImage(st.image, origin),
        url: `${origin}/story/${st.slug}`,
        readMinutes: st.readMinutes,
        category: st.categories?.[0] || 'Archive',
        hook: st.hook || st.summary,
        slug: st.slug,
      })),
      requestText: requestTopic || undefined,
      requestTopic: requestTopic || undefined,
      requestCategory: requestCategory || undefined,
      requestId: selectedRequest ? selectedRequest.id.slice(-6).toUpperCase() : undefined,
      voterCount: selectedRequest?.votes,
      date: selectedRequest ? formatDate(selectedRequest.created_at) : undefined,
      subject: subject || 'Towncrier Dispatch',
      quotedMessage: replyToMessage?.content,
      originalMessage: replyToMessage?.content,
      quotedSubject: replyToMessage?.subject,
      quotedDate: formatDate(replyToMessage?.createdAt),
      originalDate: formatDate(replyToMessage?.createdAt),
      quotedContext:
        replyToMessage?.sourceContext ||
        (replyToMessage?.messageType === 'email_reply' ? 'Email reply' : 'Direct contact'),
      signature: 'The Towncrier Desk',
    };
  };

  // Live Reactive HTML Preview
  const renderedHtml = useMemo(() => {
    const template = currentTemplate;
    const currentOrigin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://thetowncrier.fyi';

    const previewEmail =
      previewRecipientEmail ||
      (sendMode === 'individual' && selectedEmails.length > 0 ? selectedEmails[0] : null) ||
      availableRecipients[0]?.email ||
      'reader@example.com';

    const rawHtml = fillMergeTags(
      template.generateHtml(buildTemplateData(replaceVariables(bodyHtml), currentOrigin)),
      previewValues(previewEmail, currentOrigin)
    );

    const baseTag = `<base href="${currentOrigin}/" target="_blank">`;
    return rawHtml.replace(/<head>/i, `<head>${baseTag}`);
  }, [
    currentTemplate,
    activeStory,
    activeMultiStories,
    attachStory,
    headline,
    bodyHtml,
    selectedEmails,
    previewRecipientEmail,
    availableRecipients,
    activeSubscribersList,
    ctaText,
    financeAmount,
    tokenCount,
    receiptNumber,
    requestTopic,
    requestId,
    requestCategory,
    subject,
    sendMode,
    replyToMessage,
  ]);

  const quillModules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote', 'link'],
      ['clean'],
    ],
  };

  // Dispatch Action: a reply goes out now, threaded on the reader's email; everything else is queued
  // on the server, which sends one message per reader and skips anyone who unsubscribed.
  const handleSend = async () => {
    let recipientList: string[] = [];
    if (isReplyMode || sendMode === 'individual') {
      recipientList = selectedEmails.filter((em) => /^\S+@\S+\.\S+$/.test(em));
      if (recipientList.length === 0) {
        setFeedback({
          type: 'error',
          message: selectedEmails.length === 0
            ? 'Please add at least one recipient.'
            : "None of the selected addresses look like valid emails. Please check them.",
        });
        return;
      }
    } else if (activeSubscribersList.length === 0) {
      setFeedback({ type: 'error', message: 'There are no active subscribers to send this to.' });
      return;
    }

    if (!subject.trim()) {
      setFeedback({ type: 'error', message: 'Please add a subject line.' });
      return;
    }

    setIsSending(true);
    setFeedback(null);

    try {
      const liveOrigin =
        typeof window !== 'undefined' && window.location?.origin && !window.location.origin.includes('localhost')
          ? window.location.origin
          : 'https://thetowncrier.fyi';
      const template = currentTemplate;
      const details = {
        from,
        subject,
        attachments,
        templateId: template.id,
        templateName: template.name,
        kind: template.category || 'dispatch',
        adminName: senderAdminName,
      };

      const html = template.generateHtml(buildTemplateData(replaceVariables(bodyHtml), liveOrigin));

      if (isReplyMode) {
        const recipientEmail = recipientList[0];
        const res = await sendEmail({ ...details, to: [recipientEmail], html, inReplyTo: replyToMessage?.id });
        if (!res.success) {
          setFeedback({ type: 'error', message: res.error || "We couldn't send this email. Please try again." });
          return;
        }
        const recorded = (await onSentReply?.({ subject, body_html: bodyHtml, template_id: selectedTemplateId })) ?? true;
        setFeedback({
          type: 'success',
          message: recorded
            ? `Reply sent to ${recipientEmail}. It's saved in the Inbox thread.`
            : `Reply sent to ${recipientEmail}, but it isn't saved in the Inbox thread. Don't send it again.`,
        });
        setTimeout(() => onClose(), 2000);
        return;
      }

      const res = await queueBroadcast(
        sendMode === 'all'
          ? { ...details, html, audience: 'subscribers' }
          : { ...details, html, recipients: recipientList }
      );
      if (!res.success) {
        setFeedback({ type: 'error', message: res.error || "We couldn't queue this email. Please try again." });
        return;
      }
      if (res.queued === 0) {
        setFeedback({ type: 'error', message: 'Nobody to send this to: everyone you picked has unsubscribed.' });
        return;
      }
      const skipped = sendMode === 'individual' ? recipientList.length - res.queued : 0;
      setFeedback({
        type: 'success',
        message:
          `Queued for ${res.queued} reader${res.queued === 1 ? '' : 's'}. Each gets their own copy; follow it in the Outbox.` +
          (skipped > 0 ? ` ${skipped} left out because they unsubscribed.` : ''),
      });
      setTimeout(() => onClose(), 2500);
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: userMessage(err, "We couldn't send this email. Please try again."),
      });
    } finally {
      setIsSending(false);
    }
  };

  // Filter templates list for Tab 1
  const filteredTemplates = useMemo(() => {
    const pool = isReplyMode ? [...REPLY_TEMPLATES, ...EMAIL_TEMPLATES] : EMAIL_TEMPLATES;
    if (templateCategoryFilter === 'all') return pool;
    return pool.filter((t: any) => t.category === templateCategoryFilter);
  }, [isReplyMode, templateCategoryFilter]);

  if (!open) return null;

  // Real Email HTML Preview for each Template Card
  const getTemplateSampleHtml = (tmpl: EmailTemplate) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thetowncrier.fyi';
    const sampleEmail = selectedEmails[0] || availableRecipients[0]?.email || 'reader@example.com';
    try {
      return fillMergeTags(
        tmpl.generateHtml(buildTemplateData(replaceVariables(bodyHtml), origin)),
        previewValues(sampleEmail, origin)
      );
    } catch {
      return `<html><body style="background:#0F131C;color:#fff;display:flex;align-items:center;justify-content:center;font-family:sans-serif;height:100vh;"><h3>${escapeHtml(tmpl.name)}</h3></body></html>`;
    }
  };

  const renderVisualTemplateMockup = (tmpl: EmailTemplate) => {
    const sampleHtml = getTemplateSampleHtml(tmpl);
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden border border-white/10 bg-[#0A0D14] shadow-inner flex items-start justify-center">
        <div className="w-[600px] h-[480px] origin-top transform scale-[0.44] pointer-events-none select-none bg-white overflow-hidden shadow-md">
          <iframe
            sandbox=""
            srcDoc={sampleHtml}
            title={tmpl.name}
            tabIndex={-1}
            className="w-full h-full border-none pointer-events-none select-none bg-white"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-transparent" />
      </div>
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md">
        {/* Custom Dark Theme Styles for ReactQuill */}
        <style>{`
          .dispatch-quill .ql-toolbar {
            background-color: #161F30 !important;
            border-color: rgba(255, 255, 255, 0.1) !important;
            border-top-left-radius: 14px;
            border-top-right-radius: 14px;
          }
          .dispatch-quill .ql-container {
            background-color: #121824 !important;
            border-color: rgba(255, 255, 255, 0.1) !important;
            color: #f3f4f6 !important;
            border-bottom-left-radius: 14px;
            border-bottom-right-radius: 14px;
            font-family: inherit !important;
            font-size: 13.5px !important;
            min-height: 140px;
          }
          .dispatch-quill .ql-stroke {
            stroke: #9CA3AF !important;
          }
          .dispatch-quill .ql-fill {
            fill: #9CA3AF !important;
          }
          .dispatch-quill .ql-picker {
            color: #9CA3AF !important;
          }
          .dispatch-quill .ql-picker-options {
            background-color: #161F30 !important;
            border-color: rgba(255, 255, 255, 0.1) !important;
            color: #f3f4f6 !important;
          }
          .dispatch-quill .ql-editor.ql-blank::before {
            color: rgba(255, 255, 255, 0.3) !important;
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.2 }}
          className="relative flex flex-col w-full max-w-7xl max-h-[94vh] sm:max-h-[92vh] bg-[#0B0F17] text-white rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/10 overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 px-5 sm:px-7 py-3.5 sm:py-4 bg-[#101622]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-crier/20 text-criersoft border border-crier/30 shadow-sm shrink-0">
                <MailIcon className="h-5 w-5 text-criersoft" />
              </span>
              <div className="min-w-0">
                <h3 className="font-tight text-base sm:text-lg md:text-xl font-bold tracking-tight truncate text-white">
                  {isReplyMode
                    ? `Reply to ${replyToMessage?.senderName || selectedEmails[0] || 'Reader'}`
                    : 'Send an Email'}
                </h3>
                <p className="text-[11px] sm:text-xs text-white/50 truncate">
                  {currentStep === 1
                    ? 'Step 1 of 2: Pick a template'
                    : `Step 2 of 2: Write and preview (${currentTemplate.name})`}
                </p>
              </div>
            </div>

            {/* Exactly 2 Clean Tabs: Template and Compose */}
            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <div className="flex items-center rounded-full bg-[#161F30] border border-white/10 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-1.5 transition-all ${
                    currentStep === 1
                      ? 'bg-crier text-white font-bold shadow-md shadow-crier/30'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <FileTextIcon className="h-3.5 w-3.5" />
                  <span>1. Templates</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-1.5 transition-all ${
                    currentStep === 2
                      ? 'bg-crier text-white font-bold shadow-md shadow-crier/30'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <PenToolIcon className="h-3.5 w-3.5" />
                  <span>2. Write & Preview</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={isSending}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-colors ml-1"
                aria-label="Close"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Modal Body Container */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5 bg-[#0B0F17]">
            {/* Feedback Alert Banner */}
            {feedback && (
              <div
                className={`flex items-start gap-3 rounded-2xl p-4 text-sm border ${
                  feedback.type === 'success'
                    ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30'
                    : 'bg-rose-950/50 text-rose-300 border-rose-500/30'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2Icon className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircleIcon className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-semibold">
                    {feedback.type === 'success' ? 'Sent' : 'Not sent'}
                  </p>
                  <p className="mt-0.5 text-xs opacity-90">{feedback.message}</p>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 1: TEMPLATES VIEW (Rich Visual Previews & Solid Dark) */}
            {/* ========================================================= */}
            {currentStep === 1 && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h4 className="font-tight text-xl font-bold tracking-tight text-white">
                      Email Templates
                    </h4>
                    <p className="text-xs text-white/50">
                      Templates for newsletters, replies, donor receipts and story updates.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: 'all', label: 'All Templates' },
                      { id: 'welcome', label: 'Welcome' },
                      { id: 'dispatch', label: 'Broadcasts' },
                      { id: 'request', label: 'Requests' },
                      { id: 'thank_you', label: 'Donations' },
                      { id: 'referral', label: 'Referrals' },
                      { id: 'receipt', label: 'Receipts' },
                      { id: 'studio', label: 'Studio' },
                      { id: 'reply', label: 'Replies' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setTemplateCategoryFilter(cat.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          templateCategoryFilter === cat.id
                            ? 'bg-crier text-white shadow-sm'
                            : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Templates Grid with Visual Mockups */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTemplates.map((tmpl) => {
                    const isSelected = selectedTemplateId === tmpl.id;
                    return (
                      <div
                        key={tmpl.id}
                        onClick={() => handleSelectTemplate(tmpl.id, false)}
                        className={`group relative rounded-2xl p-4 text-left border transition-all cursor-pointer flex flex-col justify-between bg-[#121824] ${
                          isSelected
                            ? 'border-crier ring-2 ring-crier/40 shadow-xl shadow-crier/10'
                            : 'border-white/10 hover:border-crier/50 hover:bg-[#151D2C]'
                        }`}
                      >
                        <div>
                          {/* Visual Simulated Mockup Preview */}
                          <div className="mb-3">
                            {renderVisualTemplateMockup(tmpl)}
                          </div>

                          {/* Category Badge & Swatch Dots */}
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-white/10 text-criersoft border border-white/5">
                              {tmpl.badge}
                            </span>
                            {tmpl.swatch && (
                              <div className="flex items-center gap-1">
                                {tmpl.swatch.map((col, idx) => (
                                  <span
                                    key={idx}
                                    style={{ backgroundColor: col }}
                                    className="h-2.5 w-2.5 rounded-full border border-black/40 shadow-xs"
                                  />
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Template Name & Description */}
                          <h5 className="font-tight text-base font-bold text-white group-hover:text-criersoft transition-colors">
                            {tmpl.name}
                          </h5>
                          <p className="mt-1 text-xs text-white/60 line-clamp-2 leading-relaxed">
                            {tmpl.description}
                          </p>

                          {/* Capability Tags */}
                          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/5">
                            {tmpl.supportsMultipleStories && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                                <LayersIcon className="h-2.5 w-2.5" /> 3 Stories Showcase
                              </span>
                            )}
                            {tmpl.supportsFeaturedStory && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                                <BookOpenIcon className="h-2.5 w-2.5" /> Featured Story Cover
                              </span>
                            )}
                            {tmpl.supportsFinance && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
                                ✦ Financial Receipt
                              </span>
                            )}
                            {tmpl.supportsRequest && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">
                                ✦ Story Request
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Bottom action trigger */}
                        <div className="mt-4 pt-3 flex items-center justify-between border-t border-white/10">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectTemplate(tmpl.id, true);
                            }}
                            className={`text-xs font-bold inline-flex items-center gap-1 transition-all ${
                              isSelected
                                ? 'text-white bg-crier hover:bg-crier/90 px-3 py-1.5 rounded-full'
                                : 'text-criersoft group-hover:text-white group-hover:translate-x-0.5'
                            }`}
                          >
                            <span>{isSelected ? 'Use Template' : 'Select Template'}</span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </button>
                          {isSelected && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crier text-white">
                              <CheckIcon className="h-3 w-3" />
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Step 1 Action Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-xs text-white/50">
                    Active: <strong className="text-white">{currentTemplate.name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-2 rounded-full bg-crier hover:bg-crier/90 text-white px-6 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95"
                  >
                    <span>Continue to Write & Preview</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 2: SPLIT VIEW (COMPOSE ON LEFT, LIVE PREVIEW ON RIGHT) */}
            {/* ========================================================= */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* ----------------------------------------------------- */}
                {/* LEFT COLUMN: COMPOSE FORM CONTROLS (7 Columns)       */}
                {/* ----------------------------------------------------- */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Active Template Switcher Bar */}
                  <div className="flex items-center justify-between rounded-2xl bg-[#121824] border border-white/10 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-crier/20 text-criersoft font-bold text-xs border border-crier/30">
                        <FileTextIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-white">Template: {currentTemplate.name}</p>
                        <p className="text-[11px] text-white/50">{currentTemplate.badge}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-xs font-bold text-criersoft hover:text-white transition-colors"
                    >
                      Change Template →
                    </button>
                  </div>

                  {/* Recipient Audience Selector */}
                  <div className="rounded-2xl bg-[#121824] p-4 sm:p-5 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Send Audience:
                      </label>
                      <div className="flex items-center gap-4 text-xs">
                        <label className="flex items-center gap-1.5 cursor-pointer text-white/70 hover:text-white font-semibold">
                          <input
                            type="radio"
                            name="sendMode"
                            checked={sendMode === 'all'}
                            onChange={() => setSendMode('all')}
                            className="accent-crier"
                          />
                          <span>All Active Subscribers ({activeSubscribersList.length})</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer text-white/70 hover:text-white font-semibold">
                          <input
                            type="radio"
                            name="sendMode"
                            checked={sendMode === 'individual'}
                            onChange={() => setSendMode('individual')}
                            className="accent-crier"
                          />
                          <span>Specific Recipients</span>
                        </label>
                      </div>
                    </div>

                    {sendMode === 'all' ? (
                      <div className="rounded-xl bg-white/[0.04] border border-white/5 px-3.5 py-2.5 text-xs text-white/70 flex items-center justify-between">
                        <p>
                          Each of the <strong className="text-white">{activeSubscribersList.length} active subscribers</strong> gets their own copy. Inactive subscribers are left out.
                        </p>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                          ✦ Inactive left out
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {/* Selected recipient chips */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {selectedEmails.map((email) => {
                            const found = availableRecipients.find((r) => r.email === email);
                            return (
                              <span
                                key={email}
                                className="inline-flex items-center gap-1.5 rounded-full bg-crier/20 border border-crier/40 px-3 py-1 text-xs font-semibold text-white"
                              >
                                <span>{found?.name ? `${found.name} (${email})` : email}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveRecipient(email)}
                                  className="text-white/60 hover:text-white"
                                >
                                  <XIcon className="h-3 w-3" />
                                </button>
                              </span>
                            );
                          })}
                        </div>

                        {/* Recipient Search & Add Input */}
                        <div className="relative">
                          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
                          <input
                            ref={searchInputRef}
                            type="text"
                            value={emailSearchQuery}
                            onChange={(e) => {
                              setEmailSearchQuery(e.target.value);
                              setShowDropdown(true);
                            }}
                            onFocus={() => setShowDropdown(true)}
                            placeholder="Search by name or email…"
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 pl-9 pr-24 py-2 text-xs font-semibold text-white placeholder-white/30 focus:border-crier focus:outline-none"
                          />
                          {emailSearchQuery.includes('@') && !selectedEmails.includes(emailSearchQuery.trim()) && (
                            <button
                              type="button"
                              onClick={() => handleAddRecipient(emailSearchQuery.trim())}
                              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-crier hover:bg-crier/90 px-3 py-1 text-[11px] font-bold text-white transition-all"
                            >
                              Add Email
                            </button>
                          )}

                          {/* Autocomplete Dropdown */}
                          {showDropdown && filteredRecipients.length > 0 && (
                            <div
                              ref={dropdownRef}
                              className="absolute z-20 top-full mt-1.5 w-full rounded-xl border border-white/10 bg-[#161F30] p-1.5 shadow-2xl max-h-48 overflow-y-auto"
                            >
                              {filteredRecipients.slice(0, 8).map((rec) => (
                                <button
                                  key={rec.email}
                                  type="button"
                                  onClick={() => handleAddRecipient(rec.email)}
                                  className="w-full flex items-center justify-between p-2 rounded-lg text-left hover:bg-white/10 transition-colors text-xs text-white"
                                >
                                  <div>
                                    <p className="font-semibold">{rec.name || rec.email.split('@')[0]}</p>
                                    <p className="text-[11px] text-white/50">{rec.email}</p>
                                  </div>
                                  <span className="text-[10px] text-criersoft font-mono">+ Add</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* DYNAMIC STORY SECTION: 3 STORIES SHOWCASE */}
                  {currentTemplate.supportsMultipleStories && (
                    <div className="rounded-2xl bg-[#121824] p-4 sm:p-5 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                          <LayersIcon className="h-3.5 w-3.5 text-crier" />
                          <span>Showcase Stories (3 Stories Included):</span>
                        </label>
                        <span className="text-[10px] font-mono text-white/40">Multi-story layout</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {multiStorySlugs.map((slug, idx) => {
                          const curStory = activeMultiStories[idx];
                          return (
                            <div key={idx} className="space-y-1.5">
                              <span className="text-[10px] font-mono font-bold text-criersoft uppercase">
                                Story Slot #{idx + 1}
                              </span>
                              <select
                                value={slug}
                                onChange={(e) => handleMultiStoryChange(idx as 0 | 1 | 2, e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-[#161F30] px-2.5 py-1.5 text-xs font-semibold text-white focus:border-crier"
                              >
                                {catalogStories.map((st) => (
                                  <option key={st.slug} value={st.slug} className="bg-[#121824]">
                                    {st.title}
                                  </option>
                                ))}
                              </select>
                              <div className="relative rounded-lg overflow-hidden border border-white/10 h-16 bg-black/40">
                                <img
                                  src={curStory.image}
                                  alt={curStory.title}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/images/stories/mansa-musa-catalan.jpg';
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-1.5">
                                  <p className="text-[10px] font-bold text-white line-clamp-1">{curStory.title}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* DYNAMIC STORY SECTION: SINGLE FEATURED STORY PICKER */}
                  {currentTemplate.supportsFeaturedStory && (
                    <div className="rounded-2xl bg-[#121824] p-4 sm:p-5 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                          <BookOpenIcon className="h-3.5 w-3.5 text-crier" />
                          <span>Featured Story & Preview Artwork</span>
                        </label>
                        <span className="text-[11px] font-mono text-white/40">{activeStory.readMinutes} min read</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                        <div className="md:col-span-2 space-y-2">
                          <select
                            value={selectedStorySlug}
                            onChange={(e) => handleSingleStoryChange(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-[#161F30] px-3.5 py-2 text-xs font-semibold text-white focus:border-crier"
                          >
                            {catalogStories.map((st) => (
                              <option key={st.slug} value={st.slug} className="bg-[#121824]">
                                {st.title} ({st.readMinutes} min)
                              </option>
                            ))}
                          </select>
                          <p className="text-xs text-white/50 italic line-clamp-2">
                            "{activeStory.hook || activeStory.summary}"
                          </p>
                        </div>

                        <div className="relative rounded-xl overflow-hidden border border-white/10 h-24 bg-black/40 shadow-sm">
                          <img
                            src={activeStory.image}
                            alt={activeStory.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/stories/mansa-musa-catalan.jpg';
                            }}
                          />
                          <div className="absolute bottom-1.5 left-1.5 rounded-full bg-black/70 px-2 py-0.5 text-[9px] text-white font-mono font-bold">
                            Cover Artwork
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DYNAMIC SECTION: FINANCIAL / RECEIPT FIELDS */}
                  {currentTemplate.supportsFinance && (
                    <div className="rounded-2xl bg-[#121824] p-4 sm:p-5 border border-white/10 space-y-3">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Receipt & Transaction Parameters:
                      </label>
                      {donations.length > 0 && (
                        <div>
                          <label htmlFor="compose-donation" className="text-[11px] font-semibold text-white/60">Donation</label>
                          <select
                            id="compose-donation"
                            value={selectedDonationId}
                            onChange={(e) => chooseDonation(e.target.value)}
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          >
                            <option value="">No donation picked</option>
                            {donations.map((d) => (
                              <option key={d.id} value={d.id}>
                                {(d.email || 'Anonymous')} · ₦{Number(d.amount).toLocaleString()} · {formatDate(d.created_at)}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-white/60">Amount (NGN)</label>
                          <input
                            type="text"
                            value={financeAmount}
                            onChange={(e) => setFinanceAmount(e.target.value)}
                            placeholder="e.g. 5,000"
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-white/60">Tokens Loaded</label>
                          <input
                            type="number"
                            min={1}
                            value={tokenCount ?? ''}
                            onChange={(e) => setTokenCount(e.target.value ? Number(e.target.value) : undefined)}
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-white/60">Payment Reference</label>
                          <input
                            type="text"
                            value={receiptNumber}
                            onChange={(e) => setReceiptNumber(e.target.value)}
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DYNAMIC SECTION: STORY REQUEST FIELDS */}
                  {currentTemplate.supportsRequest && (
                    <div className="rounded-2xl bg-[#121824] p-4 sm:p-5 border border-white/10 space-y-3">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Story Request Details:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="text-[11px] font-semibold text-white/60">Topic Inquired</label>
                          <input
                            type="text"
                            value={requestTopic}
                            onChange={(e) => setRequestTopic(e.target.value)}
                            placeholder="Topic inquired by reader"
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          />
                        </div>
                        <div>
                          <label htmlFor="compose-request" className="text-[11px] font-semibold text-white/60">Story request</label>
                          <select
                            id="compose-request"
                            value={requestId}
                            onChange={(e) => chooseRequest(e.target.value)}
                            className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white focus:border-crier"
                          >
                            <option value="">None picked</option>
                            {storyRequests.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.topic.slice(0, 40)} · {r.votes} vote{r.votes === 1 ? '' : 's'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Subject & Headline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Subject Line:
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Email subject…"
                        className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3.5 py-2 text-xs font-semibold text-white focus:border-crier"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Email Headline:
                      </label>
                      <input
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        placeholder="Main title shown in the email…"
                        className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3.5 py-2 text-xs font-semibold text-white focus:border-crier"
                      />
                    </div>
                  </div>

                  {/* Editorial Body (ReactQuill with Dark Mode Theme) */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                      Editorial Note / Message Body:
                    </label>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121824] dispatch-quill">
                      <ReactQuill
                        theme="snow"
                        value={bodyHtml}
                        onChange={setBodyHtml}
                        modules={quillModules}
                        className="text-white"
                      />
                    </div>
                  </div>

                  {/* Button Text & Attachments */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        CTA Button Text:
                      </label>
                      <input
                        type="text"
                        value={ctaText}
                        onChange={(e) => setCtaText(e.target.value)}
                        placeholder="e.g. Start your first story →"
                        className="w-full rounded-xl bg-[#161F30] border border-white/10 px-3.5 py-2 text-xs font-semibold text-white focus:border-crier"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                        Attachments:
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#161F30] hover:bg-white/10 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer transition-colors">
                          <PaperclipIcon className="h-3.5 w-3.5 text-white/60" />
                          <span>Attach File</span>
                          <input type="file" onChange={handleFileUpload} className="hidden" />
                        </label>
                        {attachments.map((att, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white"
                          >
                            <span className="truncate max-w-[120px]">{att.filename}</span>
                            <button
                              type="button"
                              onClick={() => removeAttachment(i)}
                              className="text-white/60 hover:text-white"
                            >
                              <XIcon className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ----------------------------------------------------- */}
                {/* RIGHT COLUMN: LIVE HTML PREVIEW & DISPATCH (5 Cols)  */}
                {/* ----------------------------------------------------- */}
                <div className="lg:col-span-5 space-y-3 sticky top-0">
                  {/* Preview Header & Controls */}
                  <div className="rounded-2xl bg-[#121824] border border-white/10 p-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-bold text-white truncate">Live Preview</span>
                    </div>

                    {/* Preview Recipient Selector */}
                    {availableRecipients.length > 0 && (
                      <select
                        value={previewRecipientEmail}
                        onChange={(e) => setPreviewRecipientEmail(e.target.value)}
                        className="rounded-lg bg-[#161F30] border border-white/10 px-2 py-1 text-[11px] font-mono text-white/80 max-w-[150px] truncate"
                        title="Preview as a specific recipient"
                      >
                        <option value="">Default Preview</option>
                        {availableRecipients.slice(0, 10).map((r) => (
                          <option key={r.email} value={r.email}>
                            As: {r.name || r.email.split('@')[0]}
                          </option>
                        ))}
                      </select>
                    )}

                    {/* Device Toggle */}
                    <div className="flex items-center rounded-full bg-[#161F30] border border-white/10 p-0.5 text-xs font-semibold shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewMode('desktop')}
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] transition-all ${
                          previewMode === 'desktop' ? 'bg-crier text-white font-bold' : 'text-white/60 hover:text-white'
                        }`}
                        title="Desktop view"
                      >
                        <MonitorIcon className="h-3 w-3" />
                        <span>Desktop</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMode('mobile')}
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] transition-all ${
                          previewMode === 'mobile' ? 'bg-crier text-white font-bold' : 'text-white/60 hover:text-white'
                        }`}
                        title="Mobile view"
                      >
                        <SmartphoneIcon className="h-3 w-3" />
                        <span>Mobile</span>
                      </button>
                    </div>
                  </div>

                  {/* Device Frame Viewport */}
                  <div className="rounded-2xl border border-white/10 bg-[#070A0F] p-2 flex justify-center items-center min-h-[460px] max-h-[520px] overflow-hidden">
                    {previewMode === 'desktop' ? (
                      <div className="w-full h-[480px] rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-white flex flex-col">
                        {/* Browser simulated bar */}
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 border-b border-zinc-200 text-xs text-zinc-500 shrink-0">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-red-400" />
                            <span className="h-2 w-2 rounded-full bg-yellow-400" />
                            <span className="h-2 w-2 rounded-full bg-green-400" />
                          </div>
                          <div className="flex-1 max-w-[200px] mx-auto rounded bg-white border border-zinc-200 px-2 py-0.5 text-[10px] text-center truncate font-mono text-zinc-600">
                            thetowncrier.fyi/preview
                          </div>
                        </div>
                        <iframe
                          sandbox=""
                          srcDoc={renderedHtml}
                          title="Desktop Preview"
                          className="w-full flex-1 border-none bg-white"
                        />
                      </div>
                    ) : (
                      <div className="w-[310px] h-[480px] rounded-[32px] overflow-hidden border-4 border-zinc-800 shadow-2xl bg-white flex flex-col shrink-0">
                        <div className="h-4 bg-zinc-800 flex justify-center items-center shrink-0">
                          <div className="w-14 h-2.5 bg-zinc-900 rounded-full" />
                        </div>
                        <iframe
                          sandbox=""
                          srcDoc={renderedHtml}
                          title="Mobile Preview"
                          className="w-full flex-1 border-none bg-white"
                        />
                      </div>
                    )}
                  </div>

                  {/* Bottom Dispatch Trigger Card */}
                  <div className="rounded-2xl bg-[#121824] border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>Sender:</span>
                      <strong className="text-white font-mono truncate max-w-[200px]">{from}</strong>
                    </div>

                    <button
                      type="button"
                      onClick={handleSend}
                      disabled={isSending}
                      className="w-full rounded-full bg-crier hover:bg-crier/90 disabled:opacity-50 text-white font-bold py-3 px-5 text-sm shadow-lg shadow-crier/30 flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      {isSending ? (
                        <>
                          <Loader2Icon className="h-4 w-4 animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <SendIcon className="h-4 w-4" />
                          <span>
                            {sendMode === 'all'
                              ? `Send to ${activeSubscribersList.length} Subscribers`
                              : `Send to ${selectedEmails.length} Recipient${selectedEmails.length === 1 ? '' : 's'}`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
