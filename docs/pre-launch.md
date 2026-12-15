# Before Phase 5

Goal: the app runs locally with no obvious bugs or breaks, before we start on [launch.md](launch.md). Tighter AI pipelines and a more immersive experience come after launch ([post-launch.md](post-launch.md)). Tick items as they are done; remove an item from [known-gaps.md](known-gaps.md) when it is fixed.

Checked 2026-12-14: frontend `tsc` is clean; lint has 59 errors (none are hooks errors: 37 empty `catch {}` blocks, 15 empty functions, 6 inferrable types, 1 escape). Backend (2026-12-14): 429 tests pass, `ruff check` and `ruff format --check` are clean. The local test database (the `towncrier-test-db` Docker container on port 5434) was down because Docker Desktop was not running, so the run used the slower `test_` database on the Neon branch (10 minutes).

- [x] Backend tests, ruff check and ruff format are clean.

## Fix

- [x] **Old domain shown to readers** (2026-12-14). One `SITE_URL` in `src/lib/site.ts` replaces every `towncrier.ng` in `src`. The Studio preview now shows `thetowncrier.fyi/story/<slug>`. Checked that no `towncrier.ng` is left in the served code; the preview itself needs a community story to open, and there are none yet.
- [x] **Admin dashboard takes about 8 s to load** (2026-12-14). A new Neon connection cost about 1.2 s per query, a reused one about 0.15 s (8 queries: 10.7 s against 2.2 s). `DB_CONN_MAX_AGE` now defaults to 60. In the browser as an admin the dashboard's 14 to 17 requests finish in about 4 to 5 s, slowest about 1 s, once Vite's first load is included (the dev server is threaded and each thread opens its first connection once). Earlier it was about 8 s.
- [x] **Silent admin failures** (2026-12-14). With writes blocked in the browser, each shows a red toast and leaves the screen as it was: editorial "Publish Now" (the dialog stays open to retry), delete a story from the editorial catalog, community story publish and delete, token adjustment, inbox delete. Create a custom story was changed the same way but not clicked. Building a draft already did (Phase 4). The local copy of a story or message is now changed only after the server accepts it. The remaining empty `catch {}` blocks in the dashboard are clipboard copies and are fine.
- [x] **Hardcoded "Online" status card** removed from the dashboard (2026-12-15). The stat row is now four cards (2 across on small screens, 4 on large). The layout is not yet looked at in the browser: the pane was signed out.
- [x] **Error boundary** (audit M19) was already plain: "Something went wrong" with Reload and Go to the homepage, no error text and no admin button (checked 2026-12-15 by rendering it around a component that throws).
- [x] **"Guess the number" in the editor's manual layout picker** (2026-12-15). The server never writes `guess` or `words`, so six game layouts (Guess the number, Letter guess, Word scramble, Crack the code, Finish the quote, Word search) crashed when picked on a generated story. `usableTemplates` in `src/utils/storyLayout.ts` now hides them, and the automatic picker, the editor's Style menu and its rotate button all use it. Checked in the browser against the real layout lists: 35 game layouts become 29 for a story without the fields, and none of the six was picked across 300 sample stories. The editor's menu itself was not clicked (the pane was signed out). Stories whose game section was auto-picked from a shorter list may now get a different game; the same story still always gets the same one.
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
