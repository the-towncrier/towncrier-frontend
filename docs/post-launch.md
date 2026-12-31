# Post-launch

What we do after go-live ([launch.md](launch.md)). Two kinds of work: checks that can only be done on production, and improvements. Tick items as they are done.

## Tests on production

### Paystack (live keys, real money)

Test mode was clicked through on 2026-12-07 with hand-signed webhooks. These checks need the live setup. Use low values and refund them.

- [ ] Send a test event from the Paystack dashboard and check it is stored as `processed`.
- [ ] A real low-value token purchase: pay, check the balance rises once, replay the webhook and check it does not rise again.
- [ ] A real monthly gift: the plan appears in Paystack, the subscription turns `active`, and the cancel link in the thank-you email stops it.
- [ ] A monthly gift's second charge (renewal): a new `Payment` is linked to the subscription and the donor is not charged twice for one cycle.
- [ ] A failed monthly charge starts the grace period (see Cloud Tasks below for the timer).
- [ ] In the admin screen, refund a payment and cancel a subscription. A refund Paystack refuses shows its message and changes nothing. Never clicked in `AdminDashboard` so far.
- [ ] Paystack-delivered webhooks (real delivery, event order, retries): every event so far was signed by hand.

### Cloud Tasks

Tested once the queue and service account in [launch.md](launch.md) are set up.

- [ ] Fail a charge on a subscription and check the task appears in the queue with a time 4 days ahead (shorten the grace period for the test), then run it from the console and see the subscription become cancelled.
- [ ] `POST /api/tasks/expire-subscription-grace/` and `POST /api/tasks/run-story-generation/` with any other token return 401.
- [ ] Start a story in the Studio and check Cloud Tasks runs it to the end (up to about 3 minutes).
- [ ] The story job sweeper (every 5 minutes) refunds a job stuck for 10 minutes and runs one Cloud Tasks missed.

## Improvements

### Emails

- [ ] Move the fixed emails to the server (see known-gaps.md): the refund and cancel-subscription receipts. The Send Message editor's design library in `src/lib/email.ts` stays in the browser until the editor itself is reworked.

### Tighten the AI pipelines

- Portraits are patchy: search by the person's name plus role or era; use Europeana's project key.
- Thin credits: skip photos with no named creator when a better one exists, or look up the creator from the source page.
- Slow and fragile when Gemini is overloaded: give the backup writer (Groq) a better share of the time budget, switch sooner, and check a Groq story reads as well.
- Details and evidence for each: [known-gaps.md](known-gaps.md).

### User experience and immersiveness

- Make the stories feel more immersive: sound, motion and the reading flow.
- Smoother, more polished interaction across the app.
- Accessibility (audit M20): dialog roles, Escape and focus trapping in modals, reduced motion, fewer render-blocking fonts.

### Later list

The rest of the "Later" list in [audit-2026-11.md](audit-2026-11.md) (stories only in the database, pagination, splitting `AdminDashboard`, central config, lint, dead code, tests, README) and [future-works.md](future-works.md).
