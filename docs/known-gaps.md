# Known gaps

Things that are wrong or missing right now and are not part of an audit phase. Each says what is wrong and what fixing it needs. Remove an item when it is fixed. This file holds details; the tickboxes are in [pre-launch.md](pre-launch.md) and [post-launch.md](post-launch.md).

## Story unlocks

- **A paid unlock is lost with the story.** If the author unpublishes or deletes a community story, readers who paid a token for it can no longer read it and get no token back. Found 2026-12-31. Fix needs a product decision: keep it readable for those readers, or refund the token.

## AI Studio (found at the end of Phase 4)

**Not checked by hand**
- **Regenerate on a published story.** Regenerating a draft was clicked through on 2026-12-15 and works. No Regenerate button appears for a published story (the catalog card and the Studio editor both hide it), so the server rule that keeps it published is covered only by a backend test.

**Small bugs**
- **Fixed emails are still designed in the browser.** Sending, queueing, personalising and unsubscribing run on the server, but the HTML of the admin's email designs lives in `src/lib/email.ts`. That is fine for the designs an admin picks and edits in the Send Message editor. It is not needed for the fixed emails nobody edits: the refund receipt and the cancel-subscription receipt (the admin invite moves to the server with the invite-link work). Found 2026-12-16; nothing recorded this before, so it stayed by omission. Fix: make each a server template like the five automatic emails (`apps/messaging/templates/messaging/emails/`), then delete its builder from `email.ts`.
- **The donations table's options menu is cut off.** With only a few rows, the menu on a row (Copy, Cancel Monthly Gift, Refund) is hidden by the table's own scrolling area, so Refund can't be clicked by hand. Found 2026-12-16. Fix: let the menu escape the table, as was done for the story cards.
- **The stories written into the code cannot be moved to Draft.** Story status is Draft (admins only), Coming soon (a public teaser) or Published, and the server hides drafts. The 10 published and 9 coming-soon stories live in `src/data/stories.ts`, not the database, so the server has nothing to hide. The catalog therefore hides "Move to Draft" for them, and a "draft" status on one is ignored (they keep the status written in the code). Fix: move those stories into the database (audit M2), then drop the `builtInSlugs` check in `AdminDashboard.tsx` and the draft exception in `getAllStories()`.

**Quality, for the later AI pass**
- **Portraits are patchy.** People often get no real portrait and show the silhouette (the Queen Amina story had none for either person; FESTAC 77 had 2 of 3). Fix: look for portraits with a better search (the person's name plus their role or era). Europeana is a photo source now (2026-12-14) but returns little for single people.
- **Some credits are thin.** One Queen Amina photo is credited to "Unknown" with the licence "See source". It is real and traceable, but weak. Fix: skip photos with no named creator when a better one exists, or look up the creator from the source page.
- **Slow and fragile when Gemini is overloaded.** On 2026-12-14 Gemini failed or returned 503 on every model for several minutes. One story failed (token refunded, email sent) and the next only finished by switching to the backup writer (Groq): 144 s against 68 s on a good day. Fix: give the backup writer a better share of the time budget and decide when to switch sooner; check the story still reads as well when Groq writes it.
