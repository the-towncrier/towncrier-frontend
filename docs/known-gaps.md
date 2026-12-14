# Known gaps

Things that are wrong or missing right now and are not part of an audit phase. Each says what is wrong and what fixing it needs. Remove an item when it is fixed.

## AI Studio (found at the end of Phase 4)

**Not checked by hand**
- **Admin editor Regenerate.** The button runs the same server job as the Studio, and it type-checks and its job tests pass, but nobody has clicked it in the browser. Fix: sign in as an admin, regenerate a published story and a draft, and check the published one stays published.

**Small bugs**
- **"Guess the number" in the editor's layout picker.** The automatic picker skips this game when a story has no number to guess, but the editor's manual picker still lists it, and picking it breaks that section. The server never saves a number. Fix: hide it in the editor too when the story has none, or make the game draw nothing without one.

**Quality, for the later AI pass**
- **Portraits are patchy.** People often get no real portrait and show the silhouette (the Queen Amina story had none for either person; FESTAC 77 had 2 of 3). Fix: look for portraits with a better search (the person's name plus their role or era). Europeana is a photo source now (2026-12-14) but returns little for single people.
- **Some credits are thin.** One Queen Amina photo is credited to "Unknown" with the licence "See source". It is real and traceable, but weak. Fix: skip photos with no named creator when a better one exists, or look up the creator from the source page.
- **Slow and fragile when Gemini is overloaded.** On 2026-12-14 Gemini failed or returned 503 on every model for several minutes. One story failed (token refunded, email sent) and the next only finished by switching to the backup writer (Groq): 144 s against 68 s on a good day. Fix: give the backup writer a better share of the time budget and decide when to switch sooner; check the story still reads as well when Groq writes it.
