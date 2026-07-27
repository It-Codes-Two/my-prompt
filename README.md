# MyPrompt

Save, organize, and reuse your AI prompts — from a web dashboard and from a browser extension that injects them straight into ChatGPT, Claude, Gemini, and Perplexity.

![MyPrompt extension in action](docs/media/extension-demo.gif)

## Project status

Built as a product, no longer operated as a service. The code is complete and MIT-licensed; issues and PRs are reviewed occasionally.

## Stack & structure

| Project | Directory | Stack |
|---|---|---|
| Web app | `src/` (root) | Vue 3 · TypeScript · Firebase/Firestore · VueFire · Tailwind CSS |
| Browser extension | `extension/` | Vue 3 · TypeScript · Vite · Chrome APIs |
| Shared types & utils | `shared/` | Plain TypeScript, imported via the `@shared` alias |
| Cloud Functions | `functions/` | Node.js · SSR/SEO for public prompts, atomic usage counters |

See [`CLAUDE.md`](CLAUDE.md) for a deeper tour of each project.

## Quickstart (no account needed)

The app runs entirely against the Firebase Local Emulator Suite — no real Firebase project, no Google account, no card required.

```bash
npm install
npm run emulators   # terminal A — Auth :9099, Firestore :8080, UI at 127.0.0.1:4000
npm run dev          # terminal B
```

Emulators start empty: create a user from the Emulator UI (127.0.0.1:4000) and sign up in the app.

### Seed the community section

The public community feed is empty on a fresh install. Populate it locally with:

```bash
npm run seed:community:local
```

## Deploy to your own Firebase project

1. Create a Firebase project (Blaze plan — Cloud Functions v2 requires it).
2. Copy `.env.example` → `.env` and fill in your Web SDK config (these values are not secret, but keep them out of the repo since they're project-specific).
3. `firebase use --add` to link the CLI to your project (this creates a local, gitignored `.firebaserc`).
4. Deploy Firestore rules: `firebase deploy --only firestore:rules`
5. Build and deploy functions: `firebase deploy --only functions`
6. Build the web app (`npm run build`) and deploy `dist/` to `firebase deploy --only hosting`.

## Browser extension

```bash
cd extension
node_modules/.bin/vite build
```

Then load `extension/dist` as an unpacked extension from `chrome://extensions`. If you plan to publish your own build to the Chrome Web Store, generate your own signing key (Chrome assigns a new extension ID automatically once `manifest.json`'s `key` field is absent).

Copy `extension/.env.example` → `extension/.env` with your own Firebase config. The extension signs in with email/password only (no Google sign-in).

## Tests

```bash
npm run test:run  # unit tests (Vitest)
npm run test:rules # Firestore security rules (Vitest + emulator, requires Java/JRE)
npm run test:all  # both
```

## Screenshots

![Dashboard](docs/media/dashboard.png)
![Community](docs/media/community.png)
![Prompt editor with variables](docs/media/editor.png)

## Contributing

Run the tests above before opening a PR — they gate CI. Responses may be slow since the project isn't in active development, but PRs and issues are welcome.

## Support

If you find MyPrompt useful, you can [buy us a coffee ☕](https://www.paypal.com/paypalme/myprompt).

## License

MIT — see [LICENSE](LICENSE).
