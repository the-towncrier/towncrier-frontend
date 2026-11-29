import PaystackPop from '@paystack/inline-js';

export interface PaystackPaymentOptions {
  email: string;
  amount: number; // in Naira (₦)
  currency?: string; // 'NGN'
  reference?: string;
  metadata?: Record<string, any>;
  onSuccess: (transaction: { reference: string; status: string; [key: string]: any }) => void;
  onCancel?: () => void;
}

export function openPaystackModal(options: PaystackPaymentOptions) {
  const publicKey = (import.meta as any).env?.VITE_PAYSTACK_PUBLIC_KEY || '';
  if (!publicKey) {
    paymentUnavailable(options, new Error('VITE_PAYSTACK_PUBLIC_KEY is not configured'));
    return;
  }

  const ref =
    options.reference ||
    `TC-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 1000)}`;

  const cleanEmail =
    options.email && /^\S+@\S+\.\S+$/.test(options.email.trim())
      ? options.email.trim()
      : 'donor@towncrier.ng';

  try {
    const paystack = new PaystackPop();
    paystack.newTransaction({
      key: publicKey,
      email: cleanEmail,
      amount: Math.round(options.amount * 100), // Paystack accepts kobo (₦1 = 100 kobo)
      currency: options.currency || 'NGN',
      reference: ref,
      metadata: {
        custom_fields: [
          {
            display_name: 'Payment Category',
            variable_name: 'category',
            value: options.metadata?.category || 'Towncrier Patron',
          },
        ],
        ...options.metadata,
      },
      onSuccess: (transaction: any) => {
        options.onSuccess({
          reference: transaction.reference || ref,
          status: 'success',
          ...transaction,
        });
      },
      onCancel: () => {
        if (options.onCancel) {
          options.onCancel();
        }
      },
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
