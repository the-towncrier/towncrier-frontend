# Launch checklist

Everything to do when Towncrier goes live, in one place, so nothing is missed. Tick items as they are done. When work adds something that only matters at launch, add it here in the same change.

Plan: backend on a free Render web service in Frankfurt (decision 0008 in `towncrier-backend/docs/decisions/`), frontend stays on Vercel, database on Neon's production branch. Phase 5 of [audit-2026-11.md](audit-2026-11.md) is the summary; this file is the full list.

## Before launch

- [x] Phases 3 (Money) and 4 (AI Studio) of the audit are done, or deliberately left for after launch. (Both done, 2026-12-14.)
- [ ] Everything in [pre-launch.md](pre-launch.md) is cleared: the app runs locally with no obvious bugs or breaks.
- [ ] Production gets its own secrets, so a leak from a laptop or Staging cannot reach production, and either side can be revoked without breaking the other (the leaked Resend key, N1, is the precedent).
  - **Must be new:** `DJANGO_SECRET_KEY`, the production-branch `DATABASE_URL`, `ANYMAIL_WEBHOOK_SECRET` (it sits inside the webhook URLs Brevo stores, which have pointed at tunnels), `PAYSTACK_LIVE_SECRET_KEY` (a live key should not be in a laptop `.env`; it is there today).
  - **New if they were ever exposed** (committed, pasted into a chat or ticket, screen-shared), otherwise your call; a separate production key is still the safer default where the provider allows several keys: `BREVO_API_KEY`, `BREVO_SMTP_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `UNSPLASH_ACCESS_KEY`, `OPENVERSE_CLIENT_SECRET` (with the production app's id), `EUROPEANA_API_KEY` (a project key anyway).
  - Not needed in production: `PAYSTACK_TEST_SECRET_KEY`, `TEST_DATABASE_URL`, `SUPER_ADMIN_PASSWORD` (only for seeding; `SUPER_ADMIN_EMAIL` is still needed for `seed_super_admin`).
  - Elsewhere: the Brevo SMTP key set in Neon Auth on the production branch, the Google OAuth client secret in Neon Auth, `SENTRY_AUTH_TOKEN` (Vercel, build only).
  - Not secrets: the `VITE_*` values (`VITE_PAYSTACK_PUBLIC_KEY`, `VITE_NEON_AUTH_URL`, `VITE_API_BASE_URL`, `VITE_SENTRY_DSN`) end up in the public JavaScript by design. They only need the live values.

## Database (Neon)

- [ ] Migrations run when the backend starts. Migration `accounts.0004` adds the admin invite table; admins added before it show no invite status. Migration `stories.0005` adds the three-way story status: every unpublished editorial story becomes a **Draft** (hidden from visitors), including ones that showed as Coming Soon. After migrating, open the admin catalog and use "Announce as Coming Soon" on the ones you want visitors to see again.
- [ ] The super admin is seeded on start: use a real mailbox you can read (`SUPER_ADMIN_EMAIL`).
- [ ] Production Neon Auth: add `https://thetowncrier.fyi` (and `https://www.thetowncrier.fyi` if used) to trusted origins. Staging has it, production doesn't.
- [ ] Production Neon Auth: email verification on, email provider set to Brevo SMTP (done on both branches on 2026-12-03; check it is still set).
- [ ] Google sign-in: add the production redirect URL in Google Cloud and Neon Auth, then test it with a real Google account (never tested).

## Backend (Render)

- [ ] Create a web service from `towncrier-backend`: Docker, Frankfurt, Free. Health check path `/api/health/`. Each start applies database migrations.
- [ ] Settings on the service (environment variables, or a secret file with `ENV_FILE=/etc/secrets/<name>`), see `towncrier-backend/docs/reference/environment.md`:
  - [ ] `DJANGO_SECRET_KEY` (new), `DJANGO_DEBUG=false`, `ENVIRONMENT=production`
  - [ ] `DJANGO_ALLOWED_HOSTS` and `DJANGO_CSRF_TRUSTED_ORIGINS` with the real API host
  - [ ] `CORS_ALLOWED_ORIGINS` with the real frontend origins
  - [ ] `SITE_URL=https://thetowncrier.fyi` and `API_URL` = the public backend origin (used in one-click unsubscribe links)
  - [ ] `DATABASE_URL` (pooled) and `NEON_AUTH_URL` / `NEON_AUTH_JWKS_URL` for the production branch
  - [ ] `DB_CONN_MAX_AGE` defaults to 60, so leave it unset. One instance, so the pooler limit is not a concern
  - [ ] `BREVO_API_KEY`, `BREVO_SENDER_NAME`, `BREVO_SENDER_EMAIL`, `ANYMAIL_WEBHOOK_SECRET`, `EMAIL_DAILY_ALERT_THRESHOLD`
  - [ ] `GEMINI_API_KEY`, `GROQ_API_KEY`, `UNSPLASH_ACCESS_KEY`
  - [ ] `OPENVERSE_CLIENT_ID`, `OPENVERSE_CLIENT_SECRET` from the production Openverse app ("The Towncrier Stories", info@), not the dev one
  - [ ] `PAYSTACK_LIVE_SECRET_KEY` (used because `ENVIRONMENT=production`; other environments use `PAYSTACK_TEST_SECRET_KEY`).
  - [ ] `SENTRY_DSN` (project `towncrier-server`)
  - [ ] `SUPER_ADMIN_EMAIL` and `SUPER_ADMIN_PASSWORD` for the first deploy; remove the password once you can sign in.
- [ ] Add `api.thetowncrier.fyi` as a custom domain on the service and point its DNS there.
- [ ] Keep it awake: a free uptime monitor requesting `https://api.thetowncrier.fyi/api/health/` every 10 minutes. Render says free instances are not for production, so move to a paid one once the site matters.
- [ ] Europeana: request a project API key and set it (the personal key in the local `.env` is for development only).
- [ ] Media uploads: create a `storage:write` credential on the production branch (Neon console) and set `STORAGE_ENDPOINT_URL` (that branch's S3 endpoint), `STORAGE_ACCESS_KEY_ID` and `STORAGE_SECRET_ACCESS_KEY` on Render. Upload one image as admin and check it shows on the live site.

## Frontend (Vercel)

The backend is live at `https://api.thetowncrier.fyi` (2027-01-01). Always use that domain, never the host's own address, so the backend can move hosts with one DNS change. Do these in order; the live site still serves the old build, and the new one must not be published before step 3.

1. [ ] Find out why the domain still serves the 21 December build although `main` deploys (production branch, domain assignment, or a manual promotion needed).
2. [ ] Set the Production variables:
   - [ ] `VITE_API_BASE_URL=https://api.thetowncrier.fyi` (no trailing slash)
   - [ ] `VITE_NEON_AUTH_URL` for the Neon production branch (same value as the backend's `NEON_AUTH_URL`)
   - [ ] `VITE_PAYSTACK_PUBLIC_KEY` (live)
   - [ ] `VITE_SENTRY_DSN` (project `towncrier-frontend`)
   - [ ] `SENTRY_AUTH_TOKEN` (secret, never committed)
3. [ ] Remove the old `VITE_RESEND_*` variables.
4. [ ] Merge the sitemap PR (`launch-sitemap`, PR 15): it sends the sitemap and social previews to the API domain.
5. [ ] Redeploy, since variables only apply to new builds, and publish that build to the domain.
6. [ ] Check: sign in, stories load, an admin image upload, a video plays and seeks, `/sitemap.xml`, and one readable production stack trace in Sentry.
- [x] Keep `console.error` in production builds, and send it to Sentry with emails scrubbed (audit M18, 2026-12-31).

## Email (Brevo)

- [x] Brevo webhooks point at `https://api.thetowncrier.fyi` (2027-01-01). Brevo has one set per account, so never run `configure_brevo_webhooks` against a tunnel again.
- [ ] Send one real email and check it turns `delivered` in the admin outbox.
- [ ] Reply to it and check the reply reaches the admin inbox.
- [ ] Check Gmail's one-click unsubscribe on a real newsletter.
- [ ] Decide on the Brevo plan. The free plan allows about 300 emails a day; raise `EMAIL_DAILY_ALERT_THRESHOLD` to match a paid plan.
- [ ] DNS for `thetowncrier.fyi` and `reply.thetowncrier.fyi` is still authenticated in Brevo (DKIM, DMARC).

## Payments (Paystack)

- [ ] Live keys in place (see above).
- [ ] **Later:** once Paystack is live, paste `https://api.thetowncrier.fyi/api/payments/paystack/webhook/` into Dashboard → Settings → API Keys & Webhooks → Live Webhook URL, and set `PAYSTACK_LIVE_SECRET_KEY` on Render.

Everything else about Paystack is tested on production after launch, with real money: see [post-launch.md](post-launch.md).

## Monitoring (Sentry)

- [ ] Production errors arrive in `towncrier-server` and `towncrier-frontend` under environment `production`.
- [ ] An alert rule that emails you on new issues (Sentry's default is fine to start).
- [ ] Trace sample rate in production is 10% on both apps; adjust once there is traffic.

## Site

- [ ] Media on a CDN with cache headers (audit H21) and lazy-loaded routes (audit H20). Done in code 2026-12-31: videos and story photos are in the public `media` bucket on Neon's production branch, and `vercel.json` rewrites `/Videos` and `/images` to it. After deploy, check a video plays and seeks, and look for `x-vercel-cache: HIT`; files over 10 MB may not be cached by Vercel. To replace a file, upload it under a new name.
- [ ] Map `api.thetowncrier.fyi` to Cloud Run and add it to `DJANGO_ALLOWED_HOSTS`; `vercel.json` sends `/sitemap.xml` and crawler link previews there. Merge that change only once the host answers, then check both (audit M16).
- [ ] Real domains everywhere. `src` has no `towncrier.ng` left (2026-12-14); check Brevo, Paystack and the Google and Neon Auth consoles for old addresses (audit M7).

## After launch

- [ ] Delete the old Vercel serverless functions and the Supabase project.
- [ ] Delete the Staging test data you don't need (test admins, test emails in the outbox).
