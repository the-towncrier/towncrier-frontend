# Launch checklist

Everything to do when Towncrier goes live, in one place, so nothing is missed. Tick items as they are done. When work adds something that only matters at launch, add it here in the same change.

Plan: backend on Google Cloud Run in `europe-west3` (decision 0006 in `towncrier-backend/docs/decisions/`), frontend stays on Vercel, database on Neon's production branch. Phase 5 of [audit-2026-11.md](audit-2026-11.md) is the summary; this file is the full list.

## Before launch

- [ ] Phases 3 (Money) and 4 (AI Studio) of the audit are done, or deliberately left for after launch.
- [ ] Everything in [known-gaps.md](known-gaps.md) that must not go live is fixed.
- [ ] Decide whether newsletters need a postal address in the footer (the US CAN-SPAM Act expects one). The made-up address was removed on 2026-12-08; a NIPOST P.O. box is the cheap option. If you add one, put it in the email templates on both sides.
- [ ] Rotate every secret that was used on Staging or on a laptop: Django secret key, Brevo API and SMTP keys, the webhook secret, Paystack keys, Gemini, Groq and Unsplash keys.

## Database (Neon)

- [ ] Run `manage.py migrate` against the production branch.
- [ ] Run `manage.py seed_super_admin` with a real mailbox you can read (`SUPER_ADMIN_EMAIL`).
- [ ] Production Neon Auth: add `https://thetowncrier.fyi` (and `https://www.thetowncrier.fyi` if used) to trusted origins. Staging has it, production doesn't.
- [ ] Production Neon Auth: email verification on, email provider set to Brevo SMTP (done on both branches on 2026-12-03; check it is still set).
- [ ] Google sign-in: add the production redirect URL in Google Cloud and Neon Auth, then test it with a real Google account (never tested).

## Backend (Cloud Run)

- [ ] Build and deploy the container (`Dockerfile`, gunicorn).
- [ ] Settings on Cloud Run (secrets in Secret Manager), see `towncrier-backend/docs/reference/environment.md`:
  - [ ] `DJANGO_SECRET_KEY` (new), `DJANGO_DEBUG=false`, `ENVIRONMENT=production`
  - [ ] `DJANGO_ALLOWED_HOSTS` and `DJANGO_CSRF_TRUSTED_ORIGINS` with the real API host
  - [ ] `CORS_ALLOWED_ORIGINS` with the real frontend origins
  - [ ] `SITE_URL=https://thetowncrier.fyi` and `API_URL` = the public backend origin (used in one-click unsubscribe links)
  - [ ] `DATABASE_URL` (pooled) and `NEON_AUTH_URL` / `NEON_AUTH_JWKS_URL` for the production branch
  - [ ] `DB_CONN_MAX_AGE` (the admin dashboard is slow without it: every request opens a new database connection)
  - [ ] `BREVO_API_KEY`, `BREVO_SENDER_NAME`, `BREVO_SENDER_EMAIL`, `ANYMAIL_WEBHOOK_SECRET`, `EMAIL_DAILY_ALERT_THRESHOLD`
  - [ ] `GEMINI_API_KEY`, `GROQ_API_KEY`, `UNSPLASH_ACCESS_KEY`
  - [ ] `OPENVERSE_CLIENT_ID`, `OPENVERSE_CLIENT_SECRET` from the production Openverse app ("The Towncrier Stories", info@), not the dev one
  - [ ] `PAYSTACK_LIVE_SECRET_KEY` (used because `ENVIRONMENT=production`; other environments use `PAYSTACK_TEST_SECRET_KEY`).
  - [ ] `SENTRY_DSN` (project `towncrier-server`)
- [ ] Cloud Tasks (runs AI Studio story jobs, and the end of a monthly donor's grace period):
  - [ ] Create the queue in `europe-west3`, with a few retries and backoff, so a Paystack outage retries the task: `gcloud tasks queues create <queue> --location=europe-west3 --max-attempts=10 --min-backoff=60s`
  - [ ] Create a service account for it. Give the Cloud Run runtime account `roles/cloudtasks.enqueuer` on the queue and `roles/iam.serviceAccountUser` on that service account.
  - [ ] Set `CLOUD_TASKS_PROJECT`, `CLOUD_TASKS_QUEUE` and `CLOUD_TASKS_SERVICE_ACCOUNT` (and `CLOUD_TASKS_LOCATION` if not `europe-west3`). `API_URL` must be the public origin, because Cloud Tasks sends it as the token audience.
  - [ ] Test it: fail a charge on a test subscription, check the task appears in the queue with a time 4 days ahead, then run it from the console and see the subscription become cancelled. Calling the endpoint with any other token must return 401.
  - [ ] Story jobs take up to about 3 minutes: keep the Cloud Run request timeout at 300 s or more. Start a story in the Studio and check it finishes; calling `POST /api/tasks/run-story-generation/` with any other token must return 401.
- [ ] Story job sweeper: run `manage.py run_story_generations` (without `--watch`) as a Cloud Run job every 5 minutes. It refunds jobs stuck for 10 minutes and runs any job Cloud Tasks missed.
- [ ] Europeana: request a project API key (the personal key is for development only) and set it before launch.
- [ ] Email queue: run `manage.py send_queued_emails` (without `--watch`) as a Cloud Run job every minute from Cloud Scheduler. Without it, newsletters never leave the queue.

## Frontend (Vercel)

- [ ] `VITE_API_BASE_URL` = the public backend origin
- [ ] `VITE_NEON_AUTH_URL` for the production branch
- [ ] `VITE_PAYSTACK_PUBLIC_KEY` (live)
- [ ] `VITE_SENTRY_DSN` (project `towncrier-frontend`)
- [ ] Remove the old `VITE_RESEND_*` variables.
- [ ] Source maps for Sentry: add `@sentry/vite-plugin` to the build with a `SENTRY_AUTH_TOKEN` (Vercel secret, never committed), and set the release from the deploy. Without this, production frontend errors show minified stack traces.
- [ ] Keep `console.error` in production builds (the build currently drops all console output; audit M18).

## Email (Brevo)

- [ ] Run `manage.py configure_brevo_webhooks https://<public backend origin>`. Brevo has one set of webhooks per account, so after this never point them at a tunnel again.
- [ ] Send one real email and check it turns `delivered` in the admin outbox.
- [ ] Reply to it and check the reply reaches the admin inbox.
- [ ] Check Gmail's one-click unsubscribe on a real newsletter.
- [ ] Decide on the Brevo plan. The free plan allows about 300 emails a day; raise `EMAIL_DAILY_ALERT_THRESHOLD` to match a paid plan.
- [ ] DNS for `thetowncrier.fyi` and `reply.thetowncrier.fyi` is still authenticated in Brevo (DKIM, DMARC).

## Payments (Paystack)

- [ ] Live keys in place (see above).
- [ ] Paystack webhook (`/api/payments/paystack/webhook/`) set in the Paystack dashboard, once for test mode and once for live. Send a test event and check it is stored as `processed`.
- [ ] A real test-mode token purchase: pay, check the balance rises once, replay the webhook and check it does not rise again.
- [ ] A real test-mode monthly gift: check the plan appears in Paystack, the subscription turns `active`, and the cancel link in the thank-you email stops it.
- [ ] A failed monthly charge (Paystack test card) starts the grace period; check the Cloud Task fires after 4 days and the subscription ends.
- [ ] A monthly gift's second charge (renewal) after the first: a new `Payment` is linked to the subscription and the donor is not charged twice for one cycle.
- [ ] In the admin screen, refund a payment and cancel a subscription; check a refund Paystack refuses shows its message and changes nothing.
- [ ] One real low-value payment, then a refund, end to end.

Phase 3 was clicked through in test mode on 2026-12-07 with hand-signed webhooks. The unchecked items above are what that run did not cover; details in `towncrier-backend/docs/port/status.md` under "Not verified".

## Monitoring (Sentry)

- [ ] Production errors arrive in `towncrier-server` and `towncrier-frontend` under environment `production`.
- [ ] An alert rule that emails you on new issues (Sentry's default is fine to start).
- [ ] Trace sample rate in production is 10% on both apps; adjust once there is traffic.

## Site

- [ ] Media on a CDN with cache headers (audit H21); lazy-loaded routes (audit H20).
- [ ] Remove the committed `public/sitemap.xml` so the dynamic sitemap is served (audit M16).
- [ ] Real domains everywhere: no `towncrier.ng` links left (audit M7).

## After launch

- [ ] Delete the old Vercel serverless functions and the Supabase project.
- [ ] Delete the Staging test data you don't need (test admins, test emails in the outbox).
