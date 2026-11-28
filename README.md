# Aqar Road

A real estate platform that connects property seekers with property owners and real estate agents.

Built with the Next.js App Router, Tailwind CSS v4, and shadcn/ui (Base UI), with first-class RTL support.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components, Partial Prefetching) |
| UI runtime | React 19 |
| Language | TypeScript 5 (strict) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/turbopack` |
| Components | [shadcn/ui](https://ui.shadcn.com) — `base-nova` style on [Base UI](https://base-ui.com) |
| Icons | [Lucide](https://lucide.dev) |
| Variants | `class-variance-authority` |
| Class merging | [`cn`](https://www.npmjs.com/package/cn) |
| Animation | `tw-animate-css` |

## Requirements

- Node.js 20 or newer
- npm (a `package-lock.json` is committed)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads as you edit `src/app/page.tsx`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint-config-next`, core-web-vitals + TypeScript) |

## Project structure

```
src/
├── app/                        # App Router: routes, layout, global styles
│   ├── layout.tsx              # Root layout (fonts, RTL DirectionProvider, metadata)
│   ├── page.tsx                # Home route
│   ├── globals.css             # Tailwind entry + shadcn theme tokens
│   └── favicon.ico
├── assets/                     # Shared static assets
│   ├── icons/icons.tsx         # Re-exported icon components
│   └── images/images.tsx       # Re-exported image assets
├── lib/
│   └── utils.ts                # `cn()` class-merge helper
├── modules/                    # One folder per feature (API, components, hooks, types)
├── shared/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives (button, direction, ...)
│   │   ├── atoms/              # Smallest reusable building blocks
│   │   ├── molecules/          # Compositions of atoms
│   │   └── organisms/          # Larger, page-level compositions
│   ├── guards/                 # Route/access guards
│   ├── hooks/                  # Shared React hooks
│   ├── types/                  # Shared TypeScript types
│   └── utils/                  # Shared utilities
└── styles/
    └── variables.css           # Project design tokens (placeholder)
```

Imports use the `@/*` alias, which resolves to `src/*` (configured in `tsconfig.json`).

## UI and theming

shadcn/ui is configured in `components.json`:

- **Style:** `base-nova` (Base UI primitives)
- **Base color:** `neutral`
- **CSS variables:** enabled
- **RTL:** enabled
- **Aliases:** `@/shared/components/ui`, `@/shared/hooks`, `@/lib/utils`

### Adding components

```bash
npx shadcn@latest add <component>
```

Components are written to `src/shared/components/ui/`. For example, `button` and `direction` are already installed.

### Theme tokens

Color, radius, sidebar, and chart tokens live in `src/app/globals.css` as CSS variables under `:root` and `.dark`, and are exposed to Tailwind through `@theme inline`. Project-specific design tokens belong in `src/styles/variables.css`.

### Dark mode

Dark mode is **class-based**. Toggle it by adding the `dark` class to the `<html>` element:

```tsx
<html className="dark">
```

### RTL

The app is set up for right-to-left layouts:

- `<html lang="ar" dir="rtl">` in `src/app/layout.tsx`
- Base UI's `DirectionProvider` wraps the app with `direction="rtl"`
- Generated shadcn components include RTL-aware classes

To add a second locale later, move `lang`/`dir` to a per-locale layout and switch the provider's `direction` accordingly.

## Feature modules

Create one folder per feature under `src/modules/`. Each module can own its API calls, components, hooks, types, and utilities, keeping feature code isolated from shared code.

## Notes

- `AGENTS.md` is maintained automatically by `next dev` — commit it with your changes rather than removing it.
- `next.config.ts` enables Cache Components and Partial Prefetching, and registers the Tailwind Turbopack CSS loader.

## Deploy

The project deploys cleanly to [Vercel](https://vercel.com/new). Any Node host that supports Next.js works too — build with `npm run build` and start with `npm run start`. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).
