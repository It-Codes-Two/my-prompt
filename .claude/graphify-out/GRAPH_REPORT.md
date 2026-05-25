# Graph Report - .  (2026-05-25)

## Corpus Check
- 1 files · ~2,361 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 89 nodes · 87 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.82)
- Token cost: 2,100 input · 950 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Package Metadata|Package Metadata]]
- [[_COMMUNITY_Registration Form Logic|Registration Form Logic]]
- [[_COMMUNITY_Dev Dependencies|Dev Dependencies]]
- [[_COMMUNITY_TypeScript Compiler Options|TypeScript Compiler Options]]
- [[_COMMUNITY_App Architecture Overview|App Architecture Overview]]
- [[_COMMUNITY_Register Page UI & Theme|Register Page UI & Theme]]
- [[_COMMUNITY_Runtime Dependencies|Runtime Dependencies]]
- [[_COMMUNITY_Project Configuration Hub|Project Configuration Hub]]
- [[_COMMUNITY_Firebase App Instance|Firebase App Instance]]
- [[_COMMUNITY_Claude Code Permissions|Claude Code Permissions]]
- [[_COMMUNITY_TS Config References|TS Config References]]
- [[_COMMUNITY_VS Code Extensions|VS Code Extensions]]
- [[_COMMUNITY_Claude Local Settings|Claude Local Settings]]

## God Nodes (most connected - your core abstractions)
1. `Registration Form` - 9 edges
2. `scripts` - 6 edges
3. `validate Function` - 6 edges
4. `Vue 3 + Tailwind + Firebase Tech Stack` - 5 edges
5. `compilerOptions` - 4 edges
6. `vite.config.ts - Vite Build Configuration` - 4 edges
7. `MyPrompt Registration Page` - 4 edges
8. `tsconfig.app.json - App TypeScript Config` - 3 edges
9. `App.vue - Root Vue Component` - 3 edges
10. `main.ts - Vue Application Entry Point` - 3 edges

## Surprising Connections (you probably didn't know these)
- `README.md - Project Documentation` --references--> `Vue 3 + Tailwind + Firebase Tech Stack`  [INFERRED]
  README.md → package.json
- `index.html - HTML Entry Point` --references--> `vite.config.ts - Vite Build Configuration`  [INFERRED]
  index.html → vite.config.ts
- `index.html - HTML Entry Point` --references--> `main.ts - Vue Application Entry Point`  [EXTRACTED]
  index.html → src/main.ts
- `main.ts - Vue Application Entry Point` --implements--> `Vue 3 + Tailwind + Firebase Tech Stack`  [INFERRED]
  src/main.ts → package.json
- `firebase.ts - Firebase Configuration & Initialization` --references--> `Vue 3 + Tailwind + Firebase Tech Stack`  [INFERRED]
  src/config/firebase.ts → package.json

## Hyperedges (group relationships)
- **User Registration Flow** — raw_register_register_form, raw_register_validate, raw_register_spinner [EXTRACTED 1.00]
- **Password Validation and Strength Check** — raw_register_password_field, raw_register_calc_strength, raw_register_password_strength [EXTRACTED 1.00]
- **Dark/Light Theme Toggle System** — raw_register_theme_toggle_btn, raw_register_toggle_theme, raw_register_theme_persistence [EXTRACTED 1.00]

## Communities (17 total, 4 thin omitted)

### Community 0 - "Package Metadata"
Cohesion: 0.15
Nodes (12): engines, node, name, private, scripts, build, build-only, dev (+4 more)

### Community 1 - "Registration Form Logic"
Cohesion: 0.24
Nodes (13): calcStrength Function, Confirm Password Input Field, Email Input Field, Client-Side Form Validation Pattern, Google OAuth Sign-Up (Simulated), Google Sign-Up Button, handleGoogleSignUp Function, Full Name Input Field (+5 more)

### Community 2 - "Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, npm-run-all2, @tsconfig/node24, @types/node, typescript, vite, vite-plugin-vue-devtools, @vitejs/plugin-vue (+2 more)

### Community 3 - "TypeScript Compiler Options"
Cohesion: 0.22
Nodes (8): compilerOptions, noUncheckedIndexedAccess, paths, tsBuildInfoFile, exclude, extends, include, @/*

### Community 4 - "App Architecture Overview"
Cohesion: 0.28
Nodes (9): env.d.ts - Vite Client Type Reference, index.html - HTML Entry Point, App.vue - Root Vue Component, main.ts - Vue Application Entry Point, tsconfig.app.json - App TypeScript Config, tsconfig.node.json - Node TypeScript Config, tsconfig.json - Root TypeScript Config, vite.config.ts - Vite Build Configuration (+1 more)

### Community 5 - "Register Page UI & Theme"
Cohesion: 0.33
Nodes (7): Dark/Light Theme System, localStorage/sessionStorage Sandbox Shim, Login Page (login.html), MyPrompt Registration Page, Theme Persistence via localStorage, Theme Toggle Button, toggleTheme Function

### Community 6 - "Runtime Dependencies"
Cohesion: 0.40
Nodes (5): dependencies, firebase, tailwindcss, @tailwindcss/vite, vue

### Community 7 - "Project Configuration Hub"
Cohesion: 0.50
Nodes (5): firebase.ts - Firebase Configuration & Initialization, Firebase Config via import.meta.env - Environment Variable Pattern, package.json - Project Manifest, README.md - Project Documentation, Vue 3 + Tailwind + Firebase Tech Stack

### Community 8 - "Firebase App Instance"
Cohesion: 0.50
Nodes (3): analytics, app, firebaseConfig

## Knowledge Gaps
- **44 isolated node(s):** `files`, `references`, `extends`, `include`, `exclude` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Dev Dependencies` to `Package Metadata`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `Registration Form` connect `Registration Form Logic` to `Register Page UI & Theme`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `files`, `references`, `extends` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._