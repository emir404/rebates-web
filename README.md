# Rebates.ai — Landing Page

Marketing site for Rebates.ai. Built as a clean, design-free skeleton — the
tooling and structure are in place, the page designs are not.

## Stack

| Concern        | Choice                                                        |
| -------------- | ------------------------------------------------------------- |
| Framework      | [Next.js 16](https://nextjs.org) (App Router, RSC)            |
| Runtime/UI     | React 19                                                      |
| Language       | TypeScript                                                    |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com)                    |
| Components     | [shadcn/ui](https://ui.shadcn.com) (Base UI primitives)       |
| Animation      | [Motion](https://motion.dev)                                  |
| Icons          | [Phosphor](https://phosphoricons.com) + Lucide (via shadcn)   |
| Theming        | [next-themes](https://github.com/pacocoursey/next-themes)     |
| Forms          | react-hook-form + [zod](https://zod.dev)                      |
| Package manager| [Bun](https://bun.sh)                                         |

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `bun run build`, `bun run start`, `bun run lint`.

## Project structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout: fonts, ThemeProvider, Toaster, metadata
│   ├── page.tsx          # Home route (intentionally blank)
│   ├── globals.css       # Tailwind v4 + shadcn theme tokens (oklch, light/dark)
│   └── favicon.ico
├── components/
│   ├── ui/               # shadcn/ui primitives (button, input, card, …)
│   ├── sections/         # Landing-page sections — empty, no designs yet
│   ├── layout/           # Header / Footer / nav — empty, no designs yet
│   └── providers/        # theme-provider.tsx (next-themes)
├── config/
│   └── site.ts           # Site metadata, links, navigation (placeholders)
├── hooks/                # Custom React hooks
├── lib/
│   └── utils.ts          # cn() helper
└── types/                # Shared TypeScript types
```

## Conventions

- **Read the docs before writing Next.js code.** This repo pins Next.js 16,
  whose APIs differ from older versions. Version-matched docs are bundled at
  `node_modules/next/dist/docs/` — see `AGENTS.md`. They are the source of truth.
- Components are **Server Components** by default; add `"use client"` only where
  you need state, effects, browser APIs, or libraries like Motion / next-themes.
- Add more shadcn components with `bunx shadcn@latest add <name>`.
- Design tokens live in `src/app/globals.css`; reference them via Tailwind
  utilities (`bg-background`, `text-foreground`, …) rather than hard-coded colors.
```
