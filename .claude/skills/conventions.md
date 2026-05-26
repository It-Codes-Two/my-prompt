# MyPrompt Conventions

## Folder structure

```
src/
├── components/
│   ├── ui/          # reusable components (Button, Input, Modal…)
│   └── pages/       # page-specific components
├── views/           # router-connected views
├── composables/     # all business logic (useXxx.ts)
├── types/           # TypeScript types
└── firebase.ts      # centralized Firestore references
```

## Vue file structure

Fixed block order in `.vue` files:
1. `<template>`
2. `<script setup lang="ts">`

## Components

- Naming: PascalCase (`MyComponent.vue`)
- `components/ui/` → reusable base components (`BaseButton.vue`, `BaseInput.vue`, etc.) — create these upfront, not inline
- **Mandatory reuse**: before creating a new component, always check whether a suitable one already exists in `components/ui/` or `components/pages/`
- `components/pages/` → components tied to a specific page/feature
- `views/` → router views only, with `View` suffix (e.g. `LoginView.vue`), no direct logic

## Styling

- Tailwind CSS utility classes only
- No scoped `<style>`, SCSS, or custom CSS

## Logic and state

- All logic goes in composables (`src/composables/useXxx.ts`)
- Vue components must not contain their own functions: import them from composables
- State and data: VueFire only (`useCollection`, `useDocument`)
- No Pinia or other stores

## Firebase authentication

- Supported providers: **email + password only** (`signInWithEmailAndPassword`)
- No Google OAuth, magic link, or other providers
- Auth logic goes in `src/composables/useAuth.ts`

## Firestore

- All Firestore collection references centralized in `src/firebase.ts`
- No direct Firestore references in components or views

## Icons

- Library: **Lucide Vue** (`@lucide/vue`)
- Per-icon imports (tree-shaking): `import { Search, Star } from '@lucide/vue'`
- Template usage: `<Search :size="18" class="shrink-0" />`
- Common props: `size`, `stroke-width`, `color`, `class`
- For dynamic icons (e.g. nav): store the **component** in the array, not an emoji string
- No emoji or Unicode characters as UI icons (⌕, ★, ⚙, ←, etc.)
- Standard sizes: `18` sidebar/inline, `20` buttons, `32–40` empty state

## TypeScript

- Types and interfaces in `src/types/`
- Env variables always prefixed with `VITE_`

## UI language

- All user-facing strings must be **English**: labels, placeholders, buttons, modals, toasts, empty states, `aria-label`, `title`, and error messages
- Do not add Italian (or other non-English) copy in the UI; keep docs and code comments in English as well
