# Graph Report - .  (2026-05-30)

## Corpus Check
- 49 files · ~43,473 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 881 nodes · 1052 edges · 136 communities (96 shown, 40 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Extension Content Scripts|Extension Content Scripts]]
- [[_COMMUNITY_Extension Background & Messaging|Extension Background & Messaging]]
- [[_COMMUNITY_Project Docs & Config|Project Docs & Config]]
- [[_COMMUNITY_Dashboard Editor & Filters|Dashboard Editor & Filters]]
- [[_COMMUNITY_Dev Dependencies & Tooling|Dev Dependencies & Tooling]]
- [[_COMMUNITY_Firestore & Community Data|Firestore & Community Data]]
- [[_COMMUNITY_Publish & Community Prompts|Publish & Community Prompts]]
- [[_COMMUNITY_Auth UI Flows|Auth UI Flows]]
- [[_COMMUNITY_Extension Manifest|Extension Manifest]]
- [[_COMMUNITY_Extension Dependencies|Extension Dependencies]]
- [[_COMMUNITY_Design System|Design System]]
- [[_COMMUNITY_Auth Composables & Tests|Auth Composables & Tests]]
- [[_COMMUNITY_Prompt Card & Entities|Prompt Card & Entities]]
- [[_COMMUNITY_Dashboard Sidebar|Dashboard Sidebar]]
- [[_COMMUNITY_Community Explore|Community Explore]]
- [[_COMMUNITY_Extension TypeScript Config|Extension TypeScript Config]]
- [[_COMMUNITY_Auth Logic & Public Prompts|Auth Logic & Public Prompts]]
- [[_COMMUNITY_Community Topbar|Community Topbar]]
- [[_COMMUNITY_E2E Tests|E2E Tests]]
- [[_COMMUNITY_README & Docs|README & Docs]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 62|Community 62]]
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 64|Community 64]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 67|Community 67]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
- [[_COMMUNITY_Community 70|Community 70]]
- [[_COMMUNITY_Community 71|Community 71]]
- [[_COMMUNITY_Community 73|Community 73]]
- [[_COMMUNITY_Community 75|Community 75]]
- [[_COMMUNITY_Community 113|Community 113]]
- [[_COMMUNITY_Community 114|Community 114]]
- [[_COMMUNITY_Community 115|Community 115]]
- [[_COMMUNITY_Community 116|Community 116]]
- [[_COMMUNITY_Community 117|Community 117]]
- [[_COMMUNITY_Community 119|Community 119]]
- [[_COMMUNITY_Community 124|Community 124]]
- [[_COMMUNITY_Community 125|Community 125]]
- [[_COMMUNITY_Community 126|Community 126]]
- [[_COMMUNITY_Community 127|Community 127]]
- [[_COMMUNITY_Community 128|Community 128]]
- [[_COMMUNITY_Community 129|Community 129]]
- [[_COMMUNITY_Community 130|Community 130]]
- [[_COMMUNITY_Community 131|Community 131]]
- [[_COMMUNITY_Community 134|Community 134]]
- [[_COMMUNITY_Community 135|Community 135]]

## God Nodes (most connected - your core abstractions)
1. `MyPrompt Design System` - 28 edges
2. `useDashboardFilters spec` - 25 edges
3. `ref` - 24 edges
4. `useCommunity()` - 22 edges
5. `Dashboard Sidebar` - 19 edges
6. `useExtensionFirestore` - 19 edges
7. `BrowsePromptsView` - 17 edges
8. `useEditorPublish` - 15 edges
9. `BrowseFoldersView` - 14 edges
10. `scripts` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Dashboard Topbar` --references--> `useUserProfile()`  [INFERRED]
  raw/dashboard.html → src/composables/data/useUserProfile.ts
- `Dashboard Sidebar` --calls--> `setTagFilter function`  [EXTRACTED]
  raw/dashboard.html → src/composables/dashboard/useDashboardFilters.ts
- `Double-Brace Variable System ({{var}})` --semantically_similar_to--> `variableValues (Prompt Template Variables)`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `timeAgo unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/timeAgo.spec.ts
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `communitySeedAdapter unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/communitySeedAdapter.spec.ts

## Communities (136 total, 40 thin omitted)

### Community 0 - "Extension Content Scripts"
Cohesion: 0.06
Nodes (51): StoredAuthUser, useContentScript, getActiveTabId(), getTextFromActiveTab(), injectTextToActiveTab(), useExtensionAuth, authReady, currentUser (+43 more)

### Community 1 - "Extension Background & Messaging"
Cohesion: 0.05
Nodes (39): background service worker, Chrome extension messaging (OPEN_POPUP / INJECT_TEXT / GET_CURRENT_TEXT), Firebase Auth with IndexedDB persistence (MV3 service worker), PlatformAdapter pattern (getText/injectText), content/index (content script entry), PLATFORM_MAP, text, createButton() (+31 more)

### Community 2 - "Project Docs & Config"
Cohesion: 0.05
Nodes (46): Architecture, Conventions, Database, Firebase / Firestore, Project: MyPrompt, Stack, Tailwind CSS, VueFire (+38 more)

### Community 3 - "Dashboard Editor & Filters"
Cohesion: 0.07
Nodes (41): { editor }, isOpen, EditorPublish type, useDashboardFilters spec, DashboardContext, DashboardEditorContext, DashboardFeedback, DashboardFilter (+33 more)

### Community 4 - "Dev Dependencies & Tooling"
Cohesion: 0.06
Nodes (34): devDependencies, jsdom, npm-run-all2, @playwright/test, @tsconfig/node24, @types/node, typescript, vite (+26 more)

### Community 5 - "Firestore & Community Data"
Cohesion: 0.08
Nodes (19): createPrivatePromptFromSource(), useForkPrompt(), Firestore schema convention, Tech stack: Vue3+TS+Firebase+Tailwind, auth, Firestore collection ref helpers, Firebase config & refs, db (+11 more)

### Community 6 - "Publish & Community Prompts"
Cohesion: 0.13
Nodes (27): PublishPromptInput, UpdatePublishedInput, usePublishPrompt(), Testing rule: run npm run test:all after changes, PublishPromptModal, Authentication E2E tests, Community E2E tests, Editor E2E tests (+19 more)

### Community 7 - "Auth UI Flows"
Cohesion: 0.09
Nodes (27): Button Component (.btn), Password Recovery Flow (3-step), Login User Flow, Password Recovery User Flow, Registration User Flow, New Prompt Button, Dashboard Topbar, Email Field (+19 more)

### Community 8 - "Extension Manifest"
Cohesion: 0.10
Nodes (23): action, default_icon, default_popup, background, service_worker, type, browser_specific_settings, gecko (+15 more)

### Community 9 - "Extension Dependencies"
Cohesion: 0.09
Nodes (22): dependencies, firebase, @lucide/vue, vue, devDependencies, @tailwindcss/vite, @types/chrome, typescript (+14 more)

### Community 10 - "Design System"
Cohesion: 0.12
Nodes (20): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Navigation Components (nav-item, folder-item, topbar) (+12 more)

### Community 11 - "Auth Composables & Tests"
Cohesion: 0.15
Nodes (15): useLoginForm spec, useRegisterForm spec, useAuth composable, mapAuthError function, isSafeRedirect(), pickStringQuery(), resolvePostAuthRoute(), useLoginForm composable (+7 more)

### Community 12 - "Prompt Card & Entities"
Cohesion: 0.13
Nodes (16): Prompt Card Component (.prompt-card), Snackbar / Toast Component (.snackbar), Desktop Dashboard Surface Spec, Prompt Entity, Tag Entity, Template Variable Entity ({{name}}), Prompt Management Flow (create/edit/copy/delete), Prompt Editor Panel (+8 more)

### Community 13 - "Dashboard Sidebar"
Cohesion: 0.12
Nodes (13): currentUser, isLoggedIn, { layout }, displayName, { user }, { filters }, route, router (+5 more)

### Community 14 - "Community Explore"
Cohesion: 0.14
Nodes (13): useCommunity composable, useCommunity(), { categoriesWithCounts }, { categoryMeta }, code, makePublicPrompt(), meta, prompts (+5 more)

### Community 15 - "Extension TypeScript Config"
Cohesion: 0.13
Nodes (14): compilerOptions, jsx, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, resolveJsonModule (+6 more)

### Community 16 - "Auth Logic & Public Prompts"
Cohesion: 0.20
Nodes (7): useAuth(), useLoginForm(), usePublicPromptBySlug(), ref, useSettings(), ACCENT_COLORS, useTheme()

### Community 17 - "Community Topbar"
Cohesion: 0.15
Nodes (10): { featuredRoute }, initials, { isDark, toggleTheme }, isLoggedIn, isPromptDetail, layout, { navigation }, route (+2 more)

### Community 18 - "E2E Tests"
Cohesion: 0.26
Nodes (6): firstCard, titleInput, dismissTour(), loginAndSkipTour(), content, titleInput

### Community 19 - "README & Docs"
Cohesion: 0.17
Nodes (11): ., code:sh (npm install), code:sh (npm run dev), code:sh (npm run build), Compile and Hot-Reload for Development, Customize configuration, Project Setup, Recommended Browser Setup (+3 more)

### Community 20 - "Community 20"
Cohesion: 0.17
Nodes (11): code:ts (interface User {), code:ts (interface Folder {), code:ts (interface Prompt {), code:ts (type PublicPromptStatus = 'published' | 'draft'), code:block5 (match /publicPrompts/{slug} {), DB Schema Firestore, Firestore rules (configure in Firebase Console), folders/{folderId} (+3 more)

### Community 21 - "Community 21"
Cohesion: 0.24
Nodes (9): usePromptVariables spec, escapeRegExp(), extractVariables(), fillPromptTemplate(), removeVariableFromContent(), syncVariableValues(), result, escapeRegExp() (+1 more)

### Community 22 - "Community 22"
Cohesion: 0.18
Nodes (7): activeTag, { data }, { featuredRoute, trendingRoute, tagRoute }, isExploreActive, isPromptDetail, navItems, route

### Community 23 - "Community 23"
Cohesion: 0.29
Nodes (8): mergeWithSeedFallback(), findSeedPublicPrompt(), getSeedPublicPrompts(), isSeedOnlySlug(), SEED_TIMESTAMP, seedToForkSource(), seedToPublicPrompt(), sortPublicPrompts()

### Community 24 - "Community 24"
Cohesion: 0.24
Nodes (10): User Entity, Sidebar Footer (User Info), API Key Management, Avatar Block (Profile), Danger Zone Section, Integrations Settings Section, Notifications Settings Section, Settings Page (+2 more)

### Community 25 - "Community 25"
Cohesion: 0.20
Nodes (9): compilerOptions, noUncheckedIndexedAccess, paths, resolveJsonModule, tsBuildInfoFile, exclude, extends, include (+1 more)

### Community 26 - "Community 26"
Cohesion: 0.31
Nodes (7): CommunityContext, CommunityDataContext, CommunityNavigationContext, CommunityKey, provideCommunity(), PublicPromptWithId, usePublicPrompts()

### Community 27 - "Community 27"
Cohesion: 0.22
Nodes (7): deleteAccount, savePreferences, saveProfile, uploadProfilePhoto, useUserProfile(), TourDeps, useTour()

### Community 28 - "Community 28"
Cohesion: 0.22
Nodes (9): Toggle Switch Component (.switch), Surface Specifications (Desktop/Extension/Mobile), Accent Color Picker, Appearance Settings Section, Browser Extension Integration, Danger Zone (Export/Delete Account), Font Size Select, Settings Page (raw/settings.html) (+1 more)

### Community 29 - "Community 29"
Cohesion: 0.25
Nodes (9): CommunityHeroCard component, CommunityMainContent component, CommunityPromptCard component, PromptEditorActions component, PromptEditorPublishMenu component, AppHeader, parts, PublicPrompt (+1 more)

### Community 30 - "Community 30"
Cohesion: 0.28
Nodes (7): DashboardSidebar component, DashboardSidebarAuthBanner component, DashboardSidebarFolders component, isCommunityRoute, DashboardPromptList component, Folder, Prompt

### Community 32 - "Community 32"
Cohesion: 0.32
Nodes (8): Folder Tree UI (.folder-item), Firestore Security Rules, folders/{folderId} Collection, prompts/{promptId} Collection, PublicPromptStatus (published|draft), publicPrompts/{slug} Collection, users/{uid} Collection, variableValues (Prompt Template Variables)

### Community 33 - "Community 33"
Cohesion: 0.25
Nodes (7): AUTH_PREVIEW_TAGLINES, useAuthPreview(), TypewriterOptions, useTypewriter(), AuthLayout component, AuthPromptPreview component, AuthPreviewPrompt

### Community 35 - "Community 35"
Cohesion: 0.33
Nodes (5): provideSettings(), SettingsKey, useIsDesktop(), useMediaQuery(), useSidebarDrawer()

### Community 36 - "Community 36"
Cohesion: 0.29
Nodes (6): CommunityTopbar component, AppHeader component, beforeEach navigation guard, router, SettingsProfilePanel component, User

### Community 37 - "Community 37"
Cohesion: 0.29
Nodes (5): categoryRestPrompts, categoryTopPrompts, description, emptyMessage, emptyTitle

### Community 38 - "Community 38"
Cohesion: 0.48
Nodes (7): MyPrompt visual brand identity, MyPrompt favicon, MyPrompt full logo (light), MyPrompt full logo dark variant, MyPrompt small logo (light), MyPrompt small logo dark variant, AppLogo

### Community 39 - "Community 39"
Cohesion: 0.33
Nodes (6): usePasswordStrength spec, usePasswordStrength composable, password, { score }, { score, label }, { segmentColor }

### Community 40 - "Community 40"
Cohesion: 0.40
Nodes (5): findCategoryBySlug(), promptMatchesCategory(), cases, cat, slugs

### Community 41 - "Community 41"
Cohesion: 0.40
Nodes (3): CommunityLayoutContext, ResizablePanelOptions, useResizablePanel()

### Community 42 - "Community 42"
Cohesion: 0.40
Nodes (5): icon128.png (extension/icons), icon16.png (extension/icons), icon32.png (extension/icons), icon48.png (extension/icons), icon16.png (extension/public/icons)

### Community 43 - "Community 43"
Cohesion: 0.70
Nodes (3): Folder, Prompt, User

### Community 44 - "Community 44"
Cohesion: 0.40
Nodes (4): SETTINGS_SECTION_LABELS, SettingsNavGroup, SettingsNavItem, SettingsSection

### Community 45 - "Community 45"
Cohesion: 0.60
Nodes (3): long, buildCandidateSlug(), slugify()

### Community 47 - "Community 47"
Cohesion: 0.67
Nodes (3): CommunitySidebar component, COMMUNITY_MY_PROMPTS, CommunitySection

### Community 50 - "Community 50"
Cohesion: 0.50
Nodes (3): original, prompts, sorted

### Community 56 - "Community 56"
Cohesion: 0.67
Nodes (3): Playwright E2E config, test:all script (vitest + playwright), Vitest unit config

## Ambiguous Edges - Review These
- `usePromptVariables (re-export)` → `PlatformAdapter pattern (getText/injectText)`  [AMBIGUOUS]
  src/composables/data/usePromptVariables.ts · relation: conceptually_related_to

## Knowledge Gaps
- **352 isolated node(s):** `files`, `references`, `extends`, `include`, `exclude` (+347 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `usePromptVariables (re-export)` and `PlatformAdapter pattern (getText/injectText)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `MyPrompt Design System` connect `Design System` to `Community 32`, `Project Docs & Config`, `Auth UI Flows`, `Prompt Card & Entities`, `Community 28`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Why does `useExtensionFirestore` connect `Extension Content Scripts` to `Community 43`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Why does `ref` connect `Auth Logic & Public Prompts` to `Community 33`, `Dashboard Editor & Filters`, `Community 35`, `Firestore & Community Data`, `Publish & Community Prompts`, `Community 41`, `Auth Composables & Tests`, `Community Explore`, `Community 27`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Are the 23 inferred relationships involving `ref` (e.g. with `useSettingsNavigation.ts` and `useSettings()`) actually correct?**
  _`ref` has 23 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useCommunity()` (e.g. with `ref` and `useCommunity composable`) actually correct?**
  _`useCommunity()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `files`, `references`, `extends` to the rest of the system?**
  _354 weakly-connected nodes found - possible documentation gaps or missing edges._