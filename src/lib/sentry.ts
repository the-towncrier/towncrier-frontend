import { useEffect } from 'react';
import { createRoutesFromChildren, matchRoutes, useLocation, useNavigationType } from 'react-router-dom';
import * as Sentry from '@sentry/react';
import { apiUrl } from './api';

const env = (import.meta as any).env ?? {};
const dsn = env.VITE_SENTRY_DSN as string | undefined;

/** Error reporting, tracing and logs. Off when VITE_SENTRY_DSN is empty. Imported first in index.tsx. */
const EMAIL = /[^\s"'<>/=&?:]+(@|%40)[^\s"'<>/=&?:]+\.[a-z]{2,}/gi;

if (dsn) {
  Sentry.init({
    dsn,
    environment: env.MODE,
    integrations: [
      Sentry.reactRouterV6BrowserTracingIntegration({
        useEffect,
        useLocation,
        useNavigationType,
        createRoutesFromChildren,
        matchRoutes,
      }),
      Sentry.captureConsoleIntegration({ levels: ['error'] }),
    ],
    tracesSampleRate: env.PROD ? 0.1 : 1.0,
    // Links a page's trace to the Django API it calls; the API allows these headers in CORS.
    tracePropagationTargets: [apiUrl('/api/')],
    // Readers type emails, names and payment details; keep them out of Sentry.
    dataCollection: { userInfo: false, httpBodies: [], urlQueryParams: false, cookies: false },
    // Logged errors can quote what the reader typed.
    beforeSend: (event) =>
      JSON.parse(JSON.stringify(event), (_, v) => (typeof v === 'string' ? v.replace(EMAIL, '[email]') : v)),
  });
}
