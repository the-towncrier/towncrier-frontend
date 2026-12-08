declare module '@paystack/inline-js' {
  export interface PaystackTransactionOptions {
    key: string;
    email: string;
    amount: number;
    currency?: string;
    reference?: string;
    plan?: string;
    metadata?: Record<string, any>;
    onSuccess?: (transaction: { reference: string; status: string; [key: string]: any }) => void;
    onCancel?: () => void;
  }

  export default class PaystackPop {
    newTransaction(options: PaystackTransactionOptions): void;
    resumeTransaction(accessCode: string): void;
  }
}
