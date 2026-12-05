# Future works

Work we chose to leave for later, with enough context to pick it up. Items from the audit's phases live in [audit-2026-11.md](audit-2026-11.md); things that are wrong right now in [known-gaps.md](known-gaps.md); everything for go-live in [launch.md](launch.md). This file is for the rest.

## Store attachments on inbound replies

**Added:** 2026-12-03, during the mailing pass.

**Today:** when a reader replies to one of our emails with an attachment (a photo, a PDF), Brevo's inbound webhook hands the backend the email. `receive_inbound_email` in `towncrier-backend/apps/messaging/services.py` saves the sender, subject and text to `InboxMessage` and drops the attachment. The admin inbox shows the text only, and nobody can see what was attached. It was the same under Resend.

**Why it waits:** keeping files needs file storage, which the project doesn't have yet. Neon Postgres is the wrong place for files.

**To do it:**
- Pick storage. Cloud Storage fits the planned Cloud Run deploy (decision 0006); Neon object storage is the other option.
- In `receive_inbound_email`, upload each attachment from the Anymail message (`message.attachments`) and save its name, type, size and storage key on the inbox message (a new `attachments` JSON column, or an `InboxAttachment` model).
- Serve them to admins only, through short-lived signed URLs, never public links.
- Set limits: a maximum size, and no executable types.
- Show them in the admin inbox thread with a download link.
