# Convenzioni MyPrompt

## Struttura cartelle

```
src/
├── components/
│   ├── ui/          # componenti riutilizzabili (Button, Input, Modal…)
│   └── pages/       # componenti specifici di una pagina
├── views/           # view collegate al router
├── composables/     # tutta la logica business (useXxx.ts)
├── types/           # tipi TypeScript
└── firebase.ts      # riferimenti Firestore centralizzati
```

## Struttura file Vue

Ordine fisso dei blocchi nei `.vue`:
1. `<template>`
2. `<script setup lang="ts">`

## Componenti

- Naming: PascalCase (`MyComponent.vue`)
- `components/ui/` → base components riutilizzabili (`BaseButton.vue`, `BaseInput.vue`, ecc.) — vanno creati subito, non inline
- **Riutilizzo obbligatorio**: prima di creare un nuovo componente, verificare sempre se ne esiste già uno adatto in `components/ui/` o `components/pages/`
- `components/pages/` → componenti legati a una specifica pagina/feature
- `views/` → solo le view del router, con suffisso `View` (es. `LoginView.vue`), niente logica diretta

## Stile

- Solo Tailwind CSS utility classes
- Niente `<style>` scoped, SCSS o CSS custom

## Logica e stato

- Tutta la logica va in composables (`src/composables/useXxx.ts`)
- I componenti Vue non contengono funzioni proprie: le importano dai composables
- Stato e dati: solo VueFire (`useCollection`, `useDocument`)
- Niente Pinia o altri store

## Autenticazione Firebase

- Provider supportati: **solo email + password** (`signInWithEmailAndPassword`)
- Niente Google OAuth, magic link o altri provider
- La logica auth va in `src/composables/useAuth.ts`

## Firestore

- Tutti i riferimenti alle collection Firestore centralizzati in `src/firebase.ts`
- Nessun riferimento diretto a Firestore nei componenti o nelle view

## Icone

- Libreria: **Lucide Vue** (`@lucide/vue`)
- Import per icona (tree-shaking): `import { Search, Star } from '@lucide/vue'`
- Uso nel template: `<Search :size="18" class="shrink-0" />`
- Props comuni: `size`, `stroke-width`, `color`, `class`
- Per icone dinamiche (es. nav): salvare il **componente** nell'array, non una stringa emoji
- Niente emoji o caratteri Unicode come icone UI (⌕, ★, ⚙, ←, ecc.)
- Dimensioni standard: `18` sidebar/inline, `20` bottoni, `32–40` empty state

## TypeScript

- Tipi e interfacce in `src/types/`
- Variabili env sempre con prefisso `VITE_`
