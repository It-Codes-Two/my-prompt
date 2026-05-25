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

## Componenti

- Naming: PascalCase (`MyComponent.vue`)
- `components/ui/` → componenti generici riutilizzabili in tutto il progetto
- `components/pages/` → componenti legati a una specifica pagina/feature
- `views/` → solo le view del router, niente logica diretta

## Stile

- Solo Tailwind CSS utility classes
- Niente `<style>` scoped, SCSS o CSS custom

## Logica e stato

- Tutta la logica va in composables (`src/composables/useXxx.ts`)
- I componenti Vue non contengono funzioni proprie: le importano dai composables
- Stato e dati: solo VueFire (`useCollection`, `useDocument`)
- Niente Pinia o altri store

## Firestore

- Tutti i riferimenti alle collection Firestore centralizzati in `src/firebase.ts`
- Nessun riferimento diretto a Firestore nei componenti o nelle view

## TypeScript

- Tipi e interfacce in `src/types/`
- Variabili env sempre con prefisso `VITE_`
