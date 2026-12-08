import PaystackPop from '@paystack/inline-js';

export interface PaystackPaymentOptions {
  email: string;
  amount: number; // in Naira (₦)
  reference: string; // always created by our server first
  plan?: string; // monthly gifts: Paystack charges the plan's amount every month
  onSuccess: (transaction: { reference: string; status: string; [key: string]: any }) => void;
  onCancel?: () => void;
}

export function openPaystackModal(options: PaystackPaymentOptions) {
  const publicKey = (import.meta as any).env?.VITE_PAYSTACK_PUBLIC_KEY || '';
  if (!publicKey) {
    paymentUnavailable(options, new Error('VITE_PAYSTACK_PUBLIC_KEY is not configured'));
    return;
  }

  try {
    const paystack = new PaystackPop();
    paystack.newTransaction({
      key: publicKey,
      email: options.email,
      amount: Math.round(options.amount * 100), // Paystack accepts kobo (₦1 = 100 kobo)
      currency: 'NGN',
      reference: options.reference,
      ...(options.plan ? { plan: options.plan } : {}),
      onSuccess: (transaction: any) => {
        options.onSuccess({ ...transaction, reference: transaction.reference || options.reference, status: 'success' });
      },
      onCancel: () => options.onCancel?.(),
    });
  } catch (err) {
    paymentUnavailable(options, err);
  }
}

function paymentUnavailable(options: PaystackPaymentOptions, err: unknown) {
  console.error('Paystack could not start:', err);
  window.alert('Payments are unavailable right now. You have not been charged.');
  options.onCancel?.();
}
