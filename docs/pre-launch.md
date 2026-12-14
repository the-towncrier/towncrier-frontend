# Before Phase 5

Goal: the app runs locally with no obvious bugs or breaks, before we start on [launch.md](launch.md). Tighter AI pipelines and a more immersive experience come after launch ([post-launch.md](post-launch.md)). Tick items as they are done; remove an item from [known-gaps.md](known-gaps.md) when it is fixed.

Checked 2026-12-14: frontend `tsc` is clean; lint has 59 errors (none are hooks errors: 37 empty `catch {}` blocks, 15 empty functions, 6 inferrable types, 1 escape). Backend (2026-12-14): 429 tests pass, `ruff check` and `ruff format --check` are clean. The local test database (the `towncrier-test-db` Docker container on port 5434) was down because Docker Desktop was not running, so the run used the slower `test_` database on the Neon branch (10 minutes).

- [x] Backend tests, ruff check and ruff format are clean.

## Fix

- [ ] **Old domain shown to readers.** The Studio shows `towncrier.ng/<slug>` as the story link (`src/pages/GanganStudio.tsx:1129`). The share and copy-link fallbacks and the email links still use `towncrier.ng` (`EndingCopyLink.tsx:7`, `EndingShare.tsx:7`, `src/lib/email.ts:153, 812`). Use `SITE_URL` (audit M7).
- [ ] **Admin dashboard takes about 8 s to load.** Every request opens a new Neon connection. Set `DB_CONN_MAX_AGE` locally and check it is fast.
- [ ] **Silent admin failures.** Editorial publish, token adjustment, community story publish and delete, inbox delete and building a draft only log to the console (audit, Phase 1 copy pass). Re-check each and show the error. The 37 empty `catch {}` blocks are where to look.
- [ ] **Hardcoded "Online" status card** in the dashboard. Show the real state or remove the card.
- [ ] **Error boundary** (audit M19): shows raw error text and a "Sign In to Admin" button to every visitor. Show a plain message instead.
- [ ] **"Guess the number" in the editor's manual layout picker** breaks the section when the story has no number ([known-gaps.md](known-gaps.md)).
- [ ] **"Regenerate" on a story request** makes another new draft, the same as "Draft in Studio". Decide what it should do.
- [ ] **Dead code in the dashboard:** the imported "create test inbox message" helper has no button.
- [x] **Europeana** is a photo source (2026-12-14): `integrations/europeana.py`, used by the story job next to Commons and Openverse. Still to see: a real Studio story that uses it (results are good for places and objects, thin for single people).
- [x] **Stale docs** updated 2026-12-14 (Studio failure handling and the Gemini timeout note in `port/status.md`, Europeana notes).

## Click through locally

Not verified in a browser yet:

- [ ] Admin editor **Regenerate**, on a published story (it must stay published) and on a draft.
- [ ] Admin **billing screen:** refund, cancel a subscription, and a refund Paystack refuses (test mode).
- [ ] **Admin invite** and **password-reset code** arrive and work.
- [ ] **Google sign-in** with a real Google account against `localhost`.
- [ ] A **broadcast** and a **story publish with newsletter** through the queue (`manage.py send_queued_emails`).
- [ ] One full pass as each role: signed-out reader, signed-in reader (sign-up, sign-in, tokens, unlock, Studio story, request a story, donate) and admin.

## Not in this list

Phase 5 on purpose, they are deploy work: media on a CDN (H21), removing `public/sitemap.xml` (M16), and lazy-loaded routes (H20, a code change you can do locally if you want a faster first load first).
