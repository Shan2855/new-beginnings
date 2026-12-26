# Cloud save integration — New Beginnings

This development branch adds a dedicated Supabase database (Singapore region).
The database's browser API exposes only the publishable key, and each
authenticated player can read and write only their own row using PostgreSQL RLS.

## Build

```sh
npm ci
npm test
npm run build
```

Vercel builds the static site into `dist`; the three-chapter game is
`/play.html`. The older root landing page is intentionally unchanged.
The SDK is pinned in the package lock and copied from its npm package into the
build. No service-role key or database password is in the repository.

## Playing on two devices

1. Open the deployed test game's `/play.html` page in your normal mobile browser.
2. Tap **Sign in for cloud saves**. Create a game account using an email and
   password; verify the email if required, then sign in. Do not share your
   password through chat.
3. If prompted, explicitly copy your existing guest save into the empty account.
   Guest data is left untouched. Do not start a new story if you want to keep
   an existing cloud story.
4. Play, then wait until the HUD says **Cloud saved ✓** before closing the tab.
5. Open the same game on another phone or laptop and sign into the same
   account. **Continue my story** resumes the cloud progress.

If Supabase email confirmation redirects to the default local Site URL,
return to the game after verifying the email and sign in normally. Configure
Authentication → URL Configuration with the approved stable deployment URL and
allowed redirects before production. This does not disable email verification.

The cloud server stores the complete save bundle (current position/state,
rolling backups, chapter checkpoints, archives), not only a chapter number.
Cloud sync coalesces pending writes while one is in flight. If offline, the
account-specific local save remains available on this browser, and a delayed
upload is retried when connectivity returns or manually in Saved games.
When two versions diverge, neither is overwritten automatically; the title
screen offers a deliberate choice and archives the discarded current state.
Guest saves, account A and account B have separate browser keys.

## Verification and limitations

- Actual database test with two synthetic authenticated IDs in a rolled-back
  transaction: insert/update, stale revision rejection, idempotent retry,
  player isolation all pass. No test player rows remain. Security advisor
  reported no lints.
- `npm test`: 76 cold-reload simulation, chapter transition, export/import,
  competing-tab protection; additional simulated two-device cloud transport
  test validates guest copy, second-device resume, stale conflict, offline
  retry, sign-out and account separation.
- Live signup/email delivery, live end-to-end browser sync and real-phone
  overnight reopening must still be tested on a reachable preview.
- A cloud write that has not finished when the browser closes is not guaranteed
  to have reached the server. Wait for **Cloud saved ✓**, and download backups.
- An old Claude Artifact's isolated mobile storage is not available from this
  website. No missing decisions from last night can be inferred.
- Free-tier projects may be subject to provider limits, inactivity pauses, and
  future changes; keep a downloaded backup.
