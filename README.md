# DittoLearning

## Development

```powershell
npm install
npm run dev
npm run build
npm run test
```

## Phase 3 configuration

Copy `.env.example` to `.env.local` and configure the Supabase public values only:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_GOOGLE_CLIENT_ID`
- `VITE_VAPID_PUBLIC_KEY`

Server secrets must be configured outside the frontend. SQL migrations are under `supabase/migrations`. Edge Function templates are under `supabase/functions`.

## Android

Native widget setup instructions are in `android-setup/README.md`. An Android project, SDK, emulator, and native AppWidgetProvider have not been verified in this workspace.

## Limitations

Supabase, Google Drive, Web Push delivery, and Android widget execution require external projects and credentials. Browser fallback reminders remain local and do not guarantee delivery while the website is closed.
