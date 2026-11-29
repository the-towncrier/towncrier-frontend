import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CoinsIcon } from 'lucide-react';
import { openPaystackModal } from '../lib/paystack';
import { useAuth } from './AuthContext';
import { getUserTokenBalanceFromDb, saveUserTokenBalanceToDb, checkUserAdminRole } from '../lib/data';
import { sendTokenPurchaseReceiptEmail } from '../lib/email';

export interface TokenPack {
  id: string;
  tokens: number;
  priceNgn: number;
  label: string;
  badge?: string;
  popular?: boolean;
}

export const TOKEN_PACKS: TokenPack[] = [
  { id: 'starter', tokens: 3, priceNgn: 3000, label: 'Starter Pack', badge: '₦1,000 / story' },
  { id: 'storyteller', tokens: 5, priceNgn: 4500, label: 'Storyteller Pack', badge: '₦900 / story', popular: true },
  { id: 'patron', tokens: 10, priceNgn: 8000, label: 'Archive Patron', badge: '₦800 / story' },
];

interface TokenContextType {
  tokens: number;
  isUnlimited: boolean;
  useToken: () => boolean;
  addTokens: (amount: number) => void;
  openTokenModal: () => void;
  closeTokenModal: () => void;
  isTokenModalOpen: boolean;
}

const TokenContext = createContext<TokenContextType | null>(null);
const TOKENS_STORAGE_KEY = 'towncrier_user_tokens';
const DEFAULT_INITIAL_TOKENS = 2; // 2 Free tokens for every new visitor!

export function TokenProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [isAdminUser, setIsAdminUser] = useState(false);

  // Check if the currently authenticated user's email has admin role
  useEffect(() => {
    let cancelled = false;
    async function verifyAdmin() {
      if (!user?.email) {
        if (!cancelled) setIsAdminUser(false);
        return;
      }
      try {
        const role = await checkUserAdminRole(user.email);
        if (!cancelled) {
          setIsAdminUser(Boolean(role));
        }
      } catch {
        if (!cancelled) setIsAdminUser(false);
      }
    }
    verifyAdmin();
    return () => {
      cancelled = true;
    };
  }, [user?.email]);

  const isUnlimited = isAdminUser;

  const getUserStorageKey = () => (user?.id ? `towncrier_tokens_${user.id}` : TOKENS_STORAGE_KEY);

  const [tokens, setTokens] = useState<number>(() => {
    try {
      const key = user?.id ? `towncrier_tokens_${user.id}` : TOKENS_STORAGE_KEY;
      const stored = localStorage.getItem(key) || localStorage.getItem(TOKENS_STORAGE_KEY);
      if (stored !== null) {
        return parseInt(stored, 10);
      }
      localStorage.setItem(key, DEFAULT_INITIAL_TOKENS.toString());
      return DEFAULT_INITIAL_TOKENS;
    } catch {
      return DEFAULT_INITIAL_TOKENS;
    }
  });

  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);

  // Sync token balance from the backend when user is authenticated (cross-device sync)
  useEffect(() => {
    if (!user?.id) return;
    let isCancelled = false;

    async function syncTokens() {
      try {
        const dbBalance = await getUserTokenBalanceFromDb(user!.id);
        if (!isCancelled && dbBalance !== null) {
          setTokens(dbBalance);
          localStorage.setItem(`towncrier_tokens_${user!.id}`, dbBalance.toString());
        }
      } catch (e) {
        console.warn('Error fetching user tokens from DB:', e);
      }
    }

    syncTokens();
    return () => { isCancelled = true; };
  }, [user?.id]);

  const addTokens = (amount: number) => {
    if (isUnlimited) return;
    setTokens((prev) => {
      const updated = Math.max(0, prev + amount);
      const key = getUserStorageKey();
      try {
        localStorage.setItem(key, updated.toString());
        localStorage.setItem(TOKENS_STORAGE_KEY, updated.toString());
      } catch {}
      if (user?.id) {
        saveUserTokenBalanceToDb(user.id, updated);
      }
      return updated;
    });
  };

  const useToken = (): boolean => {
    if (isUnlimited) {
      return true;
    }
    if (tokens <= 0) {
      setIsTokenModalOpen(true);
      return false;
    }
    setTokens((prev) => {
      const updated = Math.max(0, prev - 1);
      const key = getUserStorageKey();
      try {
        localStorage.setItem(key, updated.toString());
        localStorage.setItem(TOKENS_STORAGE_KEY, updated.toString());
      } catch {}
      if (user?.id) {
        saveUserTokenBalanceToDb(user.id, updated);
      }
      return updated;
    });
    return true;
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
        useToken,
        addTokens,
        openTokenModal,
        closeTokenModal,
        isTokenModalOpen,
      }}
    >
      {children}
      {isTokenModalOpen && !isUnlimited && <TokenPurchaseModal onClose={closeTokenModal} onPurchased={addTokens} />}
    </TokenContext.Provider>
  );
}

export function useTokens() {
  const ctx = useContext(TokenContext);
  if (!ctx) throw new Error('useTokens must be used within a TokenProvider');
  return ctx;
}

// Paystack Purchase Modal Component (Clean White Popup with Towncrier Brand Styling)
function TokenPurchaseModal({
  onClose,
  onPurchased,
}: {
  onClose: () => void;
  onPurchased: (tokens: number) => void;
}) {
  const { user, openAuthModal } = useAuth();
  const [selectedPack, setSelectedPack] = useState<TokenPack>(TOKEN_PACKS[1]);
  const [isPaying, setIsPaying] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = () => {
    if (!user) {
      onClose();
      openAuthModal('signin');
      return;
    }
    setIsPaying(true);
    openPaystackModal({
      email: user.email,
      amount: selectedPack.priceNgn,
      metadata: {
        category: 'Story Token Purchase',
        tokens: selectedPack.tokens,
        userId: user.id,
      },
      onSuccess: (transaction: any) => {
        setIsPaying(false);
        setSuccess(true);
        onPurchased(selectedPack.tokens);
        if (user?.email) {
          sendTokenPurchaseReceiptEmail({
            email: user.email,
            name: user.name || user.email.split('@')[0],
            tokenCount: selectedPack.tokens,
            amount: selectedPack.priceNgn,
            paymentRef: transaction?.reference,
          }).catch((err) => console.warn('Token receipt email failed:', err));
        }
        setTimeout(() => {
          onClose();
        }, 1600);
      },
      onCancel: () => {
        setIsPaying(false);
      },
    });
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
            <h3 className="font-tight text-2xl font-bold text-ink">+{selectedPack.tokens} Tokens Added!</h3>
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
              {TOKEN_PACKS.map((pack) => {
                const isSelected = selectedPack.id === pack.id;
                return (
                  <div
                    key={pack.id}
                    onClick={() => setSelectedPack(pack)}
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
                          {pack.popular && (
                            <span className="rounded-full bg-crier px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                              MOST POPULAR
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-stone">{pack.tokens} Story Tokens · {pack.badge}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-tight text-lg font-bold text-ink">₦{pack.priceNgn.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {!user ? (
              <div className="mt-6 rounded-2xl border border-hair bg-canvas/60 p-5 text-center">
                <h4 className="font-tight text-base font-bold text-ink">Sign in to buy tokens</h4>
                <p className="mt-1 text-xs text-stone max-w-xs mx-auto leading-relaxed">
                  You need a Towncrier account so your tokens are credited safely to your profile.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openAuthModal('signin');
                  }}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-ink px-6 py-2.5 text-xs font-bold text-canvas hover:bg-black transition-all"
                >
                  Sign In or Sign Up
                </button>
              </div>
            ) : (
              <>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-canvas px-3.5 py-2 text-xs text-stone border border-hair">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Crediting: <strong className="text-ink font-semibold">{user.email}</strong>
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isPaying}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3.5 text-sm font-semibold text-white shadow-md hover:bg-crierdeep transition-all active:scale-[0.99] disabled:opacity-50"
                >
                  {isPaying ? (
                    'Opening Secure Paystack Gateway...'
                  ) : (
                    <>
                      <span>Pay ₦{selectedPack.priceNgn.toLocaleString()} via Paystack</span>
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
