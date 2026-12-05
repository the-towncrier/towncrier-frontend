# Known gaps

Things that are wrong or missing right now and are not part of an audit phase. Each says what is wrong and what fixing it needs. Remove an item when it is fixed.

## The footer address is not real

**Added:** 2026-12-04.

Every email footer, and the unsubscribe page, says "Towncrier, 14 Broad Street, Lagos Island, Nigeria". That address is made up. Marketing email laws (Nigeria's NDPR, the US CAN-SPAM Act) expect a real postal address in bulk email, and a fake one hurts trust if anyone checks.

To fix: decide on a real address (an office, a registered business address or a P.O. box), then replace the text in the email templates on both sides (the browser templates and the server's Django templates) and on the unsubscribe page. Must be done before launch (see [launch.md](launch.md)).

## The Paystack secret key is not read

**Added:** 2026-12-04.

The backend reads `PAYSTACK_SECRET_KEY`, but the local `.env` holds `PAYSTACK_LIVE_SECRET_KEY` and `PAYSTACK_TEST_SECRET_KEY`. So the backend sees no Paystack key, and admin refunds are recorded without calling Paystack.

To fix: during Phase 3 (Money), either read the two names (test key locally, live key in production) or rename the variable in `.env`. Make the choice once, and update `towncrier-backend/docs/reference/environment.md`.
