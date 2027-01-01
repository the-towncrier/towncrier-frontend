import React, { Component, ErrorInfo, ReactNode, Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Sentry from '@sentry/react';
import { ScrollManager } from './components/ScrollManager';
import { Home } from './pages/Home';
import { StoryPage } from './pages/Story';
import { CookieBanner } from './components/CookieBanner';
import { SoundProvider } from './contexts/SoundContext';
import { TokenProvider } from './contexts/TokenContext';
import { AuthProvider } from './contexts/AuthContext';

const GanganStudio = lazy(() => import('./pages/GanganStudio').then(m => ({ default: m.GanganStudio })));
const RequestStory = lazy(() => import('./pages/RequestStory').then(m => ({ default: m.RequestStory })));
const Support = lazy(() => import('./pages/Support').then(m => ({ default: m.Support })));
const Brand = lazy(() => import('./pages/Brand').then(m => ({ default: m.Brand })));
const AdminLogin = lazy(() => import('./pages/AdminLogin').then(m => ({ default: m.AdminLogin })));
const AdminInvite = lazy(() => import('./pages/AdminInvite').then(m => ({ default: m.AdminInvite })));
const ResetPassword = lazy(() => import('./pages/ResetPassword').then(m => ({ default: m.ResetPassword })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const Unsubscribe = lazy(() => import('./pages/Unsubscribe').then(m => ({ default: m.Unsubscribe })));
const CancelMonthly = lazy(() => import('./pages/CancelMonthly').then(m => ({ default: m.CancelMonthly })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./pages/TermsOfService').then(m => ({ default: m.TermsOfService })));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy').then(m => ({ default: m.RefundPolicy })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

// Names traces after the route pattern (/story/:slug) instead of every URL.
const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled Application Error:', error, errorInfo);
    Sentry.captureException(error, { contexts: { react: { componentStack: errorInfo.componentStack } } });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#090b10] text-[#f1f2f4] p-6">
          <div className="max-w-md w-full bg-[#121622] rounded-3xl p-8 border border-white/10 text-center shadow-2xl space-y-4">
            <div className="h-12 w-12 rounded-full bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center font-bold text-xl">
              !
            </div>
            <h2 className="text-xl font-bold tracking-tight">Something went wrong</h2>
            <p className="text-sm text-white/60">
              This page didn't load properly. Reloading usually fixes it.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="rounded-full bg-crier hover:bg-crier/90 px-5 py-2.5 text-xs font-semibold text-white transition-all shadow-md"
              >
                Reload page
              </button>
              <a
                href="/"
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-all"
              >
                Go to the homepage
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface AppProps {
  /** Preview the result of the external checkout on Request a Story. */
  requestPaymentOutcome?: 'success' | 'error';
}

function AnimatedRoutes({ requestPaymentOutcome }: { requestPaymentOutcome?: 'success' | 'error' }) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0.85 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="w-full flex-1"
    >
      <Suspense fallback={<div className="min-h-screen" role="status" aria-label="Loading page" />}>
        <SentryRoutes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/story/:slug" element={<StoryPage />} />
          <Route path="/studio" element={<GanganStudio />} />
          <Route path="/request" element={<RequestStory paymentOutcome={requestPaymentOutcome} />} />
          <Route path="/support" element={<Support />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/cancel-monthly" element={<CancelMonthly />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/invite/:token" element={<AdminInvite />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="*" element={<NotFound />} />
        </SentryRoutes>
      </Suspense>
    </motion.div>
  );
}

export function App({ requestPaymentOutcome = 'success' }: AppProps) {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <SoundProvider>
          <TokenProvider>
            <BrowserRouter>
              <ScrollManager />
              <CookieBanner />
              <AnimatedRoutes requestPaymentOutcome={requestPaymentOutcome} />
            </BrowserRouter>
          </TokenProvider>
        </SoundProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}