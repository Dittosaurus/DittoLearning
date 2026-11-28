# Component Guide

Komponen yang direkomendasikan dibuat atau distandardisasi, tanpa mengubah business logic yang ada.

## Core primitives
- `Button`: primary, secondary, ghost, icon, danger.
- `Card`: compact, elevated, selected.
- `TextField`: label, helper, error, disabled.
- `Select`: native atau custom yang aksesibel.
- `Badge`: priority, status, overdue, success.
- `IconButton`: ukuran minimum 40 px.
- `Modal/Sheet`: desktop modal dan mobile sheet.
- `Toast`: success, info, error.
- `EmptyState`: icon simple, title, description, optional action.
- `ProgressBar`: progress linear ringkas.

## Layout
- `AppShell`: menyatukan sidebar/header/content.
- `PageHeader`: title, eyebrow, primary action.
- `SectionHeader`: title, supporting text, action.
- `ContentGrid`: kolom responsif berdasarkan breakpoint.

## Domain components
- `DeadlineRow`
- `TaskRow`
- `CourseCard`
- `ModuleList`
- `AttachmentRow`
- `NoteCard`
- `GoalCard`
- `SessionTimer`
- `SearchResultItem`
- `ReminderStatus`
- `ScheduleRow`

## Rules
- Jangan menaruh data mutation langsung pada primitive visual jika dapat dipisahkan.
- Semua component menerima prop semantics yang jelas.
- Gunakan `aria-*`, label, focus-visible, dan keyboard handling.
- Jangan mengandalkan warna sebagai satu-satunya status.
- Gunakan satu shortcut style untuk disabled/loading/focus/error.
- Menjaga kompatibilitas dengan StoreProvider dan IndexedDB.
