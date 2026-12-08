# Guest Module

Guest-facing module: everything shown to visitors who are not signed in (navbar, footer, and the public pages).

## Structure

- `components/` — shared guest UI, split into `atoms`, `molecules` (with per-page subfolders), and `organisms` (with per-page subfolders).
- `home/` — the home/landing page module (its own `components`, `hooks`, `types`, `utils`).
- `about/` — the about page module (its own `components`, `hooks`, `types`, `utils`).
- `hooks/` — guest-wide hooks.
- `types/` — guest-wide TypeScript types.
- `utils/` — guest-wide helpers and static data.

> **Note:** Add any new guest route (new page folder with its own `components/` and `utils/`) inside this module directory, so the guest surface stays together. The actual `page.tsx` files live under `src/app/(guest)/` and should only import from here.
