import { createContext, useCallback, useContext, useState, useEffect, ReactNode } from 'react';
import { CoinsIcon } from 'lucide-react';
import { ApiError, userMessage } from '../lib/api';
import { getPrices, pay, TokenPackPrice } from '../lib/payments';
import { useAuth } from './AuthContext';
import { getUnlockedSlugs, getUserTokenBalanceFromDb, unlockStoryOnServer } from '../lib/data';

type UnlockResult = 'unlocked' | 'no_tokens' | 'failed';

interface TokenContextType {
  tokens: number;
  isUnlimited: boolean;
  /** False until sign-in has been restored and the unlock list loaded, so a paywall is not shown by mistake. */
  ready: boolean;
  /** Reload the balance from the server, e.g. after a story was written. */
  refreshTokens: () => Promise<void>;
  isUnlocked: (slug: string) => boolean;
  /** Spends one token on the server (once per story). Opens the purchase modal when the reader has none. */
  unlockStory: (slug: string) => Promise<UnlockResult>;
  openTokenModal: () => void;
  closeTokenModal: () => void;
  isTokenModalOpen: boolean;
}

const TokenContext = createContext<TokenContextType | null>(null);

export function TokenProvider({ children }: { children: ReactNode }) {
  const { user, adminRole, loading: authLoading } = useAuth();

  const isUnlimited = adminRole !== null;

  // The server owns the balance and the unlocks; this only mirrors them.
  const [tokens, setTokens] = useState<number>(0);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [unlocksLoaded, setUnlocksLoaded] = useState(false);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [unlockFailed, setUnlockFailed] = useState(false);

  const refreshTokens = useCallback(async () => {
    if (!user?.id) return;
    try {
      const balance = await getUserTokenBalanceFromDb(user.id);
      if (balance !== null) setTokens(balance);
    } catch (e) {
      console.warn('Error fetching user tokens from DB:', e);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) {
      setTokens(0);
      setUnlocked(new Set());
      setUnlocksLoaded(true);
      return;
    }
    setUnlocksLoaded(false);
    refreshTokens();
    getUnlockedSlugs()
      .then((slugs) => setUnlocked(new Set(slugs)))
      .catch((e) => console.warn('Error fetching unlocked stories:', e))
      .finally(() => setUnlocksLoaded(true));
  }, [user?.id, refreshTokens]);

  const isUnlocked = (slug: string) => unlocked.has(slug);

  const unlockStory = async (slug: string): Promise<UnlockResult> => {
    setUnlockFailed(false);
    try {
      const balance = await unlockStoryOnServer(slug);
      if (balance !== null) setTokens(balance);
      setUnlocked((prev) => new Set(prev).add(slug));
      return 'unlocked';
    } catch (e) {
      if (e instanceof ApiError && e.status === 402) {
        setIsTokenModalOpen(true);
        return 'no_tokens';
      }
      console.error('Unlock failed:', e);
      setUnlockFailed(true);
      return 'failed';
    }
  };

  const openTokenModal = () => {
    if (isUnlimited) return;
    setIsTokenModalOpen(true);
  };
  const closeTokenModal = () => setIsTokenModalOpen(false);

  const effectiveTokens = isUnlimited ? 999999 : tokens;

  return (
    <TokenContext.Provider
      value={{
        tokens: effectiveTokens,
        isUnlimited,
        ready: !authLoading && unlocksLoaded,
        refreshTokens,
        isUnlocked,
        unlockStory,
        openTokenModal,
        closeTokenModal,
        isTokenModalOpen,
      }}
    >
      {children}
      {unlockFailed && (
        <div role="alert" className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-xl">
          <span>We couldn't unlock that story. Please try again.</span>
          <button type="button" onClick={() => setUnlockFailed(false)} aria-label="Dismiss">✕</button>
        </div>
      )}
      {isTokenModalOpen && !isUnlimited && <TokenPurchaseModal onClose={closeTokenModal} onPurchased={refreshTokens} />}
    </TokenContext.Provider>
  );
}

export function useTokens() {
  const ctx = useContext(TokenContext);
  if (!ctx) throw new Error('useTokens must be used within a TokenProvider');
  return ctx;
}

const perStory = (pack: TokenPackPrice) => `₦${Math.round(pack.price / pack.tokens).toLocaleString()} / story`;

// Paystack Purchase Modal Component (Clean White Popup with Towncrier Brand Styling)
function TokenPurchaseModal({ onClose, onPurchased }: { onClose: () => void; onPurchased: () => Promise<void> }) {
  const { user, openAuthModal } = useAuth();
  const [packs, setPacks] = useState<TokenPackPrice[]>([]);
  const [selectedId, setSelectedId] = useState('storyteller');
  const [isPaying, setIsPaying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getPrices()
      .then((prices) => setPacks(prices.token_packs))
      .catch((e) => setError(userMessage(e, "We couldn't load the prices. Please try again.")));
  }, []);

  const selectedPack = packs.find((p) => p.id === selectedId) ?? packs[0];

  const handleCheckout = async () => {
    if (!user) {
      onClose();
      openAuthModal('signin');
      return;
    }
    if (!selectedPack) return;
    setIsPaying(true);
    setError('');
    try {
      const paid = await pay({ kind: 'tokens', pack: selectedPack.id });
      if (paid) {
        await onPurchased();
        setSuccess(true);
        setTimeout(onClose, 1600);
      }
    } catch (e) {
      setError(userMessage(e, 'Your payment could not be completed. You have not been charged.'));
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl border border-hair bg-white p-6 sm:p-8 text-ink shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-canvas p-2 text-stone hover:bg-hair hover:text-ink transition-colors"
          aria-label="Close"
        >
          ✕
        </button>

        {success ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4 border border-emerald-200">
              <CoinsIcon className="h-8 w-8" />
            </div>
            <h3 className="font-tight text-2xl font-bold text-ink">+{selectedPack?.tokens} Tokens Added!</h3>
            <p className="mt-2 text-sm text-stone max-w-xs">Your story balance has been updated. Happy storytelling!</p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-crierlight border border-criersoft/30">
                <CoinsIcon className="h-5 w-5 text-crier" />
              </span>
              <div>
                <h3 className="font-tight text-2xl font-bold text-ink">Get Story Tokens</h3>
                <p className="text-xs text-stone mt-0.5">
                  1 token to create an interactive AI story · 1 token to unlock community stories
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {packs.map((pack) => {
                const isSelected = selectedPack?.id === pack.id;
                return (
                  <div
                    key={pack.id}
                    onClick={() => setSelectedId(pack.id)}
                    className={`relative flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all ${
                      isSelected
                        ? 'border-crier bg-crierlight/40 shadow-sm ring-1 ring-crier'
                        : 'border-hair bg-paperwhite hover:border-crier/40 hover:bg-canvas/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-crier bg-crier' : 'border-stone/40'
                      }`}>
                        {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-tight font-bold text-ink text-sm sm:text-base">{pack.label}</span>
                          {pack.id === 'storyteller' && (
                            <span className="rounded-full bg-crier px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                              MOST POPULAR
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-stone">{pack.tokens} Story Tokens · {perStory(pack)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-tight text-lg font-bold text-ink">₦{pack.price.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {!user ? (
              <div className="mt-6 rounded-2xl border border-hair bg-canvas/60 p-5 text-center">
                <h4 className="font-tight text-base font-bold text-ink">Sign in to buy tokens</h4>
                <p className="mt-1 text-xs text-stone max-w-xs mx-auto leading-relaxed">
                  Sign in first so we know whose account to add your tokens to.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openAuthModal('signin');
                  }}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-ink px-6 py-2.5 text-xs font-bold text-canvas hover:bg-black transition-all"
                >
                  Sign in or sign up
                </button>
              </div>
            ) : (
              <>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-canvas px-3.5 py-2 text-xs text-stone border border-hair">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Tokens go to: <strong className="text-ink font-semibold">{user.email}</strong>
                  </span>
                </div>

                {error && (
                  <p className="mt-3 text-xs text-emberdeep" role="alert">
                    {error}
                  </p>
                )}

                <button
                  onClick={handleCheckout}
                  disabled={isPaying || !selectedPack}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3.5 text-sm font-semibold text-white shadow-md hover:bg-crierdeep transition-all active:scale-[0.99] disabled:opacity-50"
                >
                  {isPaying ? (
                    'Opening Paystack…'
                  ) : (
                    <>
                      <span>Pay ₦{selectedPack?.price.toLocaleString()} via Paystack</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
