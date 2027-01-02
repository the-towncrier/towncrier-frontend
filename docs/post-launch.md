# Post-launch

What we do after go-live ([launch.md](launch.md)): production checks, then polish, then the LLM delivery phase. The LLM phase starts when everything above it is ticked.

`[ ]` not done, `[~]` partly done, `[x]` done. Every open item is ticked in one place only: [pre-launch.md](pre-launch.md), [launch.md](launch.md) or this file. Other docs hold the details.

## Tests on production

### Paystack (live keys, real money)

Test mode was clicked through on 2026-12-07 with hand-signed webhooks. These checks need the live setup. Use low values and refund them.

- [ ] Send a test event from the Paystack dashboard and check it is stored as `processed`.
- [ ] A real low-value token purchase: pay, check the balance rises once, replay the webhook and check it does not rise again.
- [x] A real monthly gift: the plan appears in Paystack, the subscription turns `active`, and the cancel link in the thank-you email stops it. (2027-01-01: subscription went to `non_renewing`.)
- [ ] A monthly gift's second charge (renewal): a new `Payment` is linked to the subscription and the donor is not charged twice for one cycle.
- [ ] A failed monthly charge starts the grace period (see Background jobs below for the timer).
- [~] In the admin screen, refund a payment and cancel a subscription. A refund Paystack refuses shows its message and changes nothing. A live ₦500 refund worked on 2027-01-01; cancelling and a refused refund not tried.
- [~] Paystack-delivered webhooks (real delivery, event order, retries): every event so far was signed by hand. One live delivery returned 200 (2027-01-01); order and retries still unseen.

### Background jobs

They run inside the web service (decision 0008 in `towncrier-backend/docs/decisions/`).

- [ ] Fail a charge on a subscription (shorten the grace period for the test) and check it ends up cancelled after the next sweep.
- [ ] Start a story in the Studio and check it runs to the end (up to about 3 minutes).
- [ ] A story job stuck by a restart is picked up by the sweeper and refunded or finished.

### Email

- [ ] An admin reply threads under the reader's email in Gmail.

## Polish

### Emails

- [ ] Move the refund and cancel-subscription receipts to the server ([known-gaps.md](known-gaps.md)). The Send Message editor's design library in `src/lib/email.ts` stays in the browser until the editor is reworked.
- [ ] Store attachments on inbound replies ([future-works.md](future-works.md)).
- [ ] Branded sign-in emails ([audit](audit-2026-11.md), "Separate pass"). Needs retries and monitoring.

### Admin dashboard

- [ ] Cancelled monthly gifts are marked, and the Subscribers tab loads from its link ([known-gaps.md](known-gaps.md)).

### Data and architecture

- [ ] Stories only in the database (M2): the 19 built-in stories, the `localStorage` overlays and story cache (rest of H2), and "Move to Draft" for built-in stories.
- [ ] Paginated lists and no full story content in lists (M3).
- [ ] Split `AdminDashboard` and the other very large files (M1).
- [ ] Central config for domains, addresses, prices and limits (rest of M7).

### Code health

- [ ] Lint errors and warnings cleared.
- [ ] Frontend tests, plus `typecheck` and `test` scripts.
- [ ] Real README.
- [ ] Dependencies: pin the `latest` ones, drop unused ones, upgrade ESLint, rename the package, scripts without `npx`.
- [ ] Dead code, including unused dashboard imports and helpers.
- [ ] Junk files (`UTF8`, `src/package.json`).
- [ ] Duplicated code: email template parts, archetype and soundscape keywords, two topic validators.
- [ ] Stop deleting the words "null" and "undefined" from messages (frontend and backend).
- [ ] Story slugs that collide must not overwrite each other.
- [ ] SVG placeholder images must not be saved as covers or sent in emails.

### User experience and immersiveness

- [ ] More immersive stories: sound, motion and reading flow.
- [ ] Smoother, more polished interaction across the app.
- [ ] Accessibility (M20): dialog roles, Escape and focus trapping in modals, reduced motion, fewer render-blocking fonts.

## LLM delivery phase

Details and evidence: [known-gaps.md](known-gaps.md).

- [ ] Patchy portraits: search by name plus role or era; use Europeana's project key.
- [ ] Thin photo credits: skip photos with no named creator when a better one exists, or look the creator up.
- [ ] Slow and fragile when Gemini is overloaded: give Groq a better share of the time budget, switch sooner, check a Groq story reads as well.
