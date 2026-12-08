import { ApiError, apiRequest } from './api';
import { openPaystackModal } from './paystack';

export interface TokenPackPrice {
  id: string;
  label: string;
  tokens: number;
  price: number;
}

export interface PriceList {
  token_packs: TokenPackPrice[];
  min_donation: number;
  min_story_request_fee: number;
}

/** What we ask the server to charge for. The server decides prices and what each payment delivers. */
export type Checkout =
  | { kind: 'tokens'; pack: string }
  | { kind: 'donation'; email: string; amount: number; frequency: 'once' | 'monthly'; is_anonymous: boolean }
  | { kind: 'story_request'; email: string; amount: number; topic: string; why: string; category: string };

interface CheckoutResponse {
  reference: string;
  amount: number;
  email: string;
  plan_code: string | null;
}

export const getPrices = () => apiRequest<PriceList>('/api/payments/prices/');

const VERIFY_ATTEMPTS = 5;
const VERIFY_WAIT_MS = 2000;

const unconfirmed = (reference: string) =>
  new ApiError(
    0,
    'payment_unconfirmed',
    `We haven't been able to confirm your payment yet. If you were charged, it will be applied shortly. Reference: ${reference}`
  );

async function verify(reference: string): Promise<void> {
  for (let attempt = 0; attempt < VERIFY_ATTEMPTS; attempt++) {
    const { status } = await apiRequest<{ status: string }>(`/api/payments/${encodeURIComponent(reference)}/verify/`, {
      method: 'POST',
    });
    if (status === 'paid') return;
    if (status !== 'pending') throw unconfirmed(reference);
    await new Promise((resolve) => setTimeout(resolve, VERIFY_WAIT_MS));
  }
  throw unconfirmed(reference);
}

/**
 * The whole payment: the server records what it expects, Paystack collects it, the server confirms it.
 * Resolves with the reference once paid, or null if the reader closed the checkout. Throws an ApiError with a
 * reader-friendly message otherwise.
 */
export async function pay(checkout: Checkout): Promise<{ reference: string; amount: number } | null> {
  const started = await apiRequest<CheckoutResponse>('/api/payments/checkout/', {
    method: 'POST',
    body: JSON.stringify(checkout),
  });

  const paid = await new Promise<boolean>((resolve) =>
    openPaystackModal({
      email: started.email,
      amount: started.amount,
      reference: started.reference,
      plan: started.plan_code ?? undefined,
      onSuccess: () => resolve(true),
      onCancel: () => resolve(false),
    })
  );
  if (!paid) return null;

  await verify(started.reference);
  return { reference: started.reference, amount: started.amount };
}

/** `token` comes from the cancel link in the donor's email. */
export async function cancelMonthlyGift(token: string): Promise<{ status: string }> {
  return apiRequest<{ status: string }>('/api/donations/subscriptions/cancel/', {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}
