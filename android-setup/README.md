# Android Home Screen Widget Setup

Website PWA tidak otomatis dapat membuat Android App Widget.

## Recommended implementation
1. Install Android Studio and an Android SDK/physical device.
2. Initialize Capacitor in the existing Vite project:
   npm install @capacitor/core @capacitor/android
   npx cap init DittoLearning com.dittlearning.app
   npm run build
   npx cap add android
   npx cap sync android
3. Keep `dist` as the web asset source.
4. Add Kotlin `AppWidgetProvider`, `RemoteViews`, and a widget layout under `android/app/src/main/java/...` and `android/app/src/main/res/xml/`.
5. Use a Supabase signed session or short-lived widget bridge; never store Supabase service_role or Google refresh tokens in SharedPreferences.
6. Cache only current user's title, course, due_at, and schedule summary in native storage.
7. Clear widget cache on logout.
8. Refresh from Supabase when app opens or WorkManager runs; use periodic work conservatively.
9. Deep-link tasks to `https://HOST/dashboard#task=UUID` or a Capacitor route and handle the hash in React.

## Current status
This repository contains an implementation plan but no Android SDK project yet. Widget and native build verification are not claimed.
