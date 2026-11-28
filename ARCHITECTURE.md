# Architecture — Phase 3 Continuation

## Implemented foundations
- Supabase PostgreSQL schema and RLS migration files.
- Supabase Auth UI for registration, login, logout, and password recovery when environment variables are configured.
- Local-to-cloud migration with idempotent upsert behavior.
- Google OAuth state and server-exchange Edge Function template.
- Service Worker push event and notification-click handling.
- Push subscription browser service.
- Web Push scheduler Edge Function template.
- Notification delivery idempotency table and scheduler SQL helper.
- Android Capacitor/App Widget preparation documentation and JavaScript widget bridge.

## Not independently verified
- Supabase credentials and project deployment.
- RLS behavior across real users.
- Google OAuth token exchange and encrypted refresh-token storage.
- Google Drive upload/download operations.
- Scheduled delivery while the website is closed.
- Native Android widget build and device behavior.

## Security boundary
Server-only secrets must remain in Supabase/Google/Netlify server secrets. Never place service_role, OAuth client secret, VAPID private key, refresh token, or encryption key in Vite variables.

## Time model
Cloud assignment deadlines use UTC-compatible `due_at`, IANA timezone in `timezone`, and separate notification preference times. Local task data remains compatible with legacy `dueDate` records.

# Architecture

## Structure

- `src/app` — application routing configuration
- `src/components` — shared layout and UI components
- `src/pages` — primary product screens
- `src/models` — domain data types
- `src/services` — local persistence and application state
- `src/styles.css` — design system and responsive styles

## Persistence

LocalStorage is used for the initial release. `StoreProvider` owns application state and persists it after every mutation. UI components consume the store through `useStore()`.

## Progress

Course and module progress are topic-completion ratios. Task completion is linked to task status. Goal progress is manually linked through the goal progress action.

## Backup

Settings exports JSON containing a schema version and application data. Imports validate basic data collections before replacing existing state after confirmation.
