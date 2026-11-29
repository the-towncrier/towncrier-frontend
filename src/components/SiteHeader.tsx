import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CoinsIcon,
  CopyIcon,
  FolderOpenIcon,
  GiftIcon,
  GlobeIcon,
  LogOutIcon,
  MenuIcon,
  PlusIcon,
  Share2Icon,
  ShieldCheckIcon,
  SparklesIcon,
  UserIcon,
  XIcon,
} from 'lucide-react';
import { TowncrierWordmark } from './brand/TowncrierLogo';
import { useTokens } from '../contexts/TokenContext';
import { useAuth } from '../contexts/AuthContext';

const LINKS = [
  { to: '/', label: 'Stories' },
  { to: '/studio', label: 'AI Studio' },
  { to: '/request', label: 'Request a story' },
  { to: '/brand', label: 'About' },
];

export function SiteHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [openMobileNav, setOpenMobileNav] = useState(false);
  const [openUserDropdown, setOpenUserDropdown] = useState(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteCopied, setInviteCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { tokens, isUnlimited, openTokenModal } = useTokens();
  const { user, openAuthModal, signOut } = useAuth();

  // Navigate to studio tab without triggering scroll when already on /studio
  const goStudio = (tab?: string) => {
    setOpenUserDropdown(false);
    if (tab) {
      navigate(`/studio?tab=${tab}#story-library`, { replace: location.pathname === '/studio' });
      if (location.pathname === '/studio') {
        const el = document.getElementById('story-library');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      navigate('/studio', { replace: location.pathname === '/studio' });
      if (location.pathname === '/studio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenUserDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-4 sm:top-4 md:inset-x-6">
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1440px] items-center justify-between rounded-full bg-canvas/90 pl-4 pr-2 sm:pl-6 text-ink shadow-[0_10px_40px_rgba(0,0,0,0.14)] border border-white/60 backdrop-blur-md">
        {/* Brand Logo */}
        <Link to="/" aria-label="Towncrier home" className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-crier">
          <TowncrierWordmark className="text-[22px] sm:text-[26px]" />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Main Desktop Nav */}
          <nav aria-label="Main" className="mr-2 hidden items-center gap-6 lg:gap-8 md:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive ? 'text-ink font-semibold' : 'text-stone hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`h-1.5 w-1.5 rounded-full bg-crier transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                    <span>{l.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Support Us Button */}
          <Link
            to="/support"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-xs sm:text-sm font-semibold text-canvas transition-transform duration-150 active:scale-[0.98] sm:inline-flex"
          >
            Support us
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-crier text-white">
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </span>
          </Link>

          {/* User Profile Avatar & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setOpenUserDropdown(!openUserDropdown)}
              className="flex items-center gap-1.5 rounded-full border border-hair bg-paperwhite p-1 pr-2 sm:pr-2.5 text-xs font-semibold text-ink shadow-sm transition-all hover:border-stone/30 hover:bg-white active:scale-95"
              title="Account & Tokens"
            >
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={user.name}
                  className="h-7 w-7 rounded-full object-cover border border-hair"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-crierlight text-crier">
                  <UserIcon className="h-4 w-4" />
                </span>
              )}
              <span className="hidden xs:inline-block font-mono text-[11px] text-stone font-medium flex items-center gap-1">
                <CoinsIcon className="h-3 w-3 text-crier" />{tokens}
              </span>
              <ChevronDownIcon className={`h-3.5 w-3.5 text-stone transition-transform duration-200 ${openUserDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {openUserDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-11 mt-2 w-72 overflow-hidden rounded-2xl border border-hair bg-white p-3 text-ink shadow-2xl"
                >
                  {/* User Profile Card */}
                  {user ? (
                    <div className="flex items-center gap-3 border-b border-hair pb-3 pt-1 px-1">
                      <img
                        src={user.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.name}`}
                        alt={user.name}
                        className="h-10 w-10 rounded-full object-cover border border-hair shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-tight text-sm font-bold text-ink truncate">{user.name}</p>
                        <p className="text-[11px] text-stone truncate">{user.email}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="border-b border-hair pb-3 pt-1 px-1">
                      <p className="font-tight text-sm font-bold text-ink">Guest Account</p>
                      <p className="text-xs text-stone mb-2">Sign in to save drafts and keep your tokens synced across devices.</p>
                      <button
                        onClick={() => {
                          setOpenUserDropdown(false);
                          openAuthModal('signin');
                        }}
                        className="w-full rounded-xl bg-crier py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-crierdeep transition-colors"
                      >
                        Sign In / Create Account
                      </button>
                    </div>
                  )}

                  {/* Token Balance & Top-up Card */}
                  <div className="my-2.5 rounded-xl bg-crierlight/50 border border-criersoft/20 p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <CoinsIcon className="h-4 w-4 text-crier shrink-0" />
                        <span className="font-tight text-xs font-bold text-ink">
                          {isUnlimited ? 'Unlimited Tokens' : `${tokens} ${tokens === 1 ? 'Story Token' : 'Story Tokens'}`}
                        </span>
                      </div>
                      {!isUnlimited && (
                        <button
                          onClick={() => {
                            setOpenUserDropdown(false);
                            openTokenModal();
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-crier px-2.5 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-crierdeep transition-all active:scale-95"
                        >
                          <PlusIcon className="h-3 w-3" />
                          <span>Get Tokens</span>
                        </button>
                      )}
                    </div>
                    <p className="mt-1.5 text-[10px] text-stone leading-tight">
                      Use 1 token to craft a new interactive story with AI or unlock community stories.
                    </p>
                  </div>

                  {/* Invite Friends Flow Entry */}
                  <button
                    onClick={() => {
                      setOpenUserDropdown(false);
                      setShowInviteModal(true);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-crier bg-crier/10 hover:bg-crier/15 transition-all text-left font-semibold text-xs mb-2 border border-crier/20 active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-2">
                      <GiftIcon className="h-4 w-4 shrink-0 text-crier" />
                      <span>Invite Friends, Get Tokens</span>
                    </span>
                    <span className="rounded-full bg-crier px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">+1 Token</span>
                  </button>

                  {/* Quick Studio Navigation Links */}
                  <div className="space-y-0.5 border-t border-hair pt-2 text-xs font-medium">
                    <button
                      onClick={() => goStudio()}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-stone hover:bg-canvas hover:text-ink transition-colors text-left"
                    >
                      <SparklesIcon className="h-4 w-4 text-crier" />
                      <span>AI Story Studio</span>
                    </button>

                    <button
                      onClick={() => goStudio('my_stories')}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-stone hover:bg-canvas hover:text-ink transition-colors text-left"
                    >
                      <GlobeIcon className="h-4 w-4 text-stone" />
                      <span>My Published Stories</span>
                    </button>

                    <button
                      onClick={() => goStudio('my_drafts')}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-stone hover:bg-canvas hover:text-ink transition-colors text-left"
                    >
                      <FolderOpenIcon className="h-4 w-4 text-stone" />
                      <span>My Private Drafts</span>
                    </button>

                    {isUnlimited && (
                      <Link
                        to="/admin"
                        onClick={() => setOpenUserDropdown(false)}
                        className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-crier hover:bg-crier/10 font-bold transition-colors text-left"
                      >
                        <ShieldCheckIcon className="h-4 w-4 text-crier" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                  </div>

                  {/* Sign Out Button */}
                  {user && (
                    <div className="border-t border-hair pt-1.5 mt-1">
                      <button
                        onClick={() => {
                          setOpenUserDropdown(false);
                          setShowSignOutConfirm(true);
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
                      >
                        <LogOutIcon className="h-3.5 w-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="rounded-full p-2.5 md:hidden text-ink"
            aria-label={openMobileNav ? 'Close menu' : 'Open menu'}
            aria-expanded={openMobileNav}
            onClick={() => setOpenMobileNav((o) => !o)}
          >
            {openMobileNav ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {openMobileNav && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-2 rounded-[28px] bg-canvas p-3 text-ink shadow-xl md:hidden border border-hair"
          >
            {[...LINKS, { to: '/support', label: 'Support us' }].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                onClick={() => setOpenMobileNav(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 font-tight text-xl font-semibold tracking-tight hover:bg-hair/60"
              >
                <span>{l.label}</span>
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>

      {/* Sign Out Confirmation Modal */}
      {showSignOutConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowSignOutConfirm(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl border border-hair"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 mx-auto mb-4">
              <LogOutIcon className="h-5 w-5 text-rose-600" />
            </div>
            <h3 className="font-tight text-lg font-bold text-ink text-center">Sign out?</h3>
            <p className="mt-1.5 text-xs text-stone text-center">You'll lose your local token balance. Make sure you're signed in with the same account next time.</p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowSignOutConfirm(false)}
                className="flex-1 rounded-full border border-hair bg-canvas py-2.5 text-xs font-semibold text-ink hover:bg-hair transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowSignOutConfirm(false); signOut(); }}
                className="flex-1 rounded-full bg-rose-600 py-2.5 text-xs font-semibold text-white hover:bg-rose-700 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Invite Friends Modal */}
      {showInviteModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setShowInviteModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-hair text-ink relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowInviteModal(false)}
              className="absolute right-5 top-5 rounded-full p-2 text-stone hover:bg-canvas transition-colors"
            >
              <XIcon className="h-4 w-4" />
            </button>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-crier/10 mx-auto mb-4 border border-crier/20">
              <GiftIcon className="h-7 w-7 text-crier" />
            </div>

            <h3 className="font-tight text-2xl font-bold text-ink text-center leading-tight">
              Bring a friend, get a token
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-stone text-center leading-relaxed max-w-sm mx-auto">
              Share your link. When a friend joins with your link, they receive <strong>2 starter tokens</strong> and you instantly get <strong>1 free token</strong> added to your balance.
            </p>

            {user ? (
              <div className="mt-6 space-y-4">
                {/* Referral Link Copy Box */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone mb-1.5 font-mono">
                    Your Personal Invite Link
                  </label>
                  <div className="flex items-center gap-2 rounded-2xl bg-canvas p-2 border border-hair">
                    <input
                      type="text"
                      readOnly
                      value={`${typeof window !== 'undefined' ? window.location.origin : 'https://thetowncrier.fyi'}/?ref=${user.id.slice(0, 8).toUpperCase()}`}
                      className="flex-1 bg-transparent px-2 text-xs font-mono font-medium text-ink focus:outline-none truncate select-all"
                    />
                    <button
                      onClick={async () => {
                        const url = `${window.location.origin}/?ref=${user.id.slice(0, 8).toUpperCase()}`;
                        try {
                          await navigator.clipboard.writeText(url);
                          setInviteCopied(true);
                          setTimeout(() => setInviteCopied(false), 2500);
                        } catch {}
                      }}
                      className="flex items-center gap-1.5 rounded-xl bg-crier px-3.5 py-2 text-xs font-bold text-white hover:bg-crierdeep transition-all shrink-0 active:scale-95"
                    >
                      {inviteCopied ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Quick Share Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `I'm exploring Towncrier — an interactive digital living archive for real African history. Use my link to claim 2 free story tokens: ${typeof window !== 'undefined' ? window.location.origin : 'https://thetowncrier.fyi'}/?ref=${user.id.slice(0, 8).toUpperCase()}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-xs font-bold text-white transition-all shadow-sm"
                  >
                    <span>Share on WhatsApp</span>
                  </a>

                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      `Explore interactive living stories of African history on @towncrier! Use my invite link to get 2 free story tokens: ${typeof window !== 'undefined' ? window.location.origin : 'https://thetowncrier.fyi'}/?ref=${user.id.slice(0, 8).toUpperCase()}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-ink hover:bg-black py-2.5 text-xs font-bold text-white transition-all shadow-sm"
                  >
                    <span>Share on X</span>
                  </a>
                </div>

                {/* Reward breakdown */}
                <div className="rounded-2xl bg-canvas p-4 border border-hair text-xs text-stone space-y-2">
                  <p className="font-bold text-ink text-[11px] uppercase tracking-wider font-mono">
                    How it counts
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-crier text-[10px] font-bold text-white shrink-0 mt-0.5">1</span>
                    <p>Friend clicks your invite link &amp; completes signup.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-crier text-[10px] font-bold text-white shrink-0 mt-0.5">2</span>
                    <p>Friend gets the usual 2 free story tokens.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white shrink-0 mt-0.5">3</span>
                    <p>You automatically get +1 free token credited to your account.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 text-center space-y-4">
                <p className="text-xs text-stone">
                  Sign in or create an account to generate your personal invite link and start earning free story tokens.
                </p>
                <button
                  onClick={() => {
                    setShowInviteModal(false);
                    openAuthModal('signin');
                  }}
                  className="w-full rounded-full bg-crier py-3 text-xs font-bold text-white hover:bg-crierdeep transition-all shadow-md"
                >
                  Sign In to Get Your Link
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}