# Phase 3 Configuration

## Supabase
1. Create a Supabase project.
2. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Netlify.
3. Apply both SQL migrations with the Supabase SQL editor or CLI.
4. Enable email auth and configure redirect URLs.
5. Never place the service_role key in Vite variables.

## Google Drive
1. Create a Google Cloud OAuth Web client.
2. Enable Google Drive API.
3. Configure consent screen and `https://.../oauth/google/callback` redirect.
4. Set server-only secrets: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_OAUTH_REDIRECT_URI, GOOGLE_REFRESH_TOKEN_ENCRYPTION_KEY.
5. Deploy the google-drive-oauth Edge Function and validate state + authorization code exchange.

## Web Push
1. Generate VAPID keys.
2. Set VITE_VAPID_PUBLIC_KEY in Netlify.
3. Set VAPID_PRIVATE_KEY and VAPID_SUBJECT as server secrets.
4. Deploy send-reminders Edge Function.
5. Schedule it using Supabase cron/pg_cron or an equivalent secure scheduler.
6. Configure push subscriptions through /settings after login and explicit permission.

## Android
1. Android SDK/device must be provided by the owner.
2. Create a Capacitor or native bridge project.
3. Native widget implementation and device verification remain unclaimed until SDK build is available.
