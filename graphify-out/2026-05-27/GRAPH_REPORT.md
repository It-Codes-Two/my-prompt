# Graph Report - .  (2026-05-26)

## Corpus Check
- 155 files · ~34,362 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 470 nodes · 495 edges · 98 communities (69 shown, 29 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Publish & Feedback|Publish & Feedback]]
- [[_COMMUNITY_Design System Components|Design System Components]]
- [[_COMMUNITY_Sidebar Navigation & Prompts|Sidebar Navigation & Prompts]]
- [[_COMMUNITY_Auth & User Profile|Auth & User Profile]]
- [[_COMMUNITY_Project Dependencies|Project Dependencies]]
- [[_COMMUNITY_Auth Animations & Preview|Auth Animations & Preview]]
- [[_COMMUNITY_Auth UI & Flows|Auth UI & Flows]]
- [[_COMMUNITY_Project Config & Docs|Project Config & Docs]]
- [[_COMMUNITY_Community Context & Types|Community Context & Types]]
- [[_COMMUNITY_Community Topbar|Community Topbar]]
- [[_COMMUNITY_Community Sidebar & Explore|Community Sidebar & Explore]]
- [[_COMMUNITY_Community Seed Data|Community Seed Data]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_Settings Panels|Settings Panels]]
- [[_COMMUNITY_Prompt Card Actions|Prompt Card Actions]]
- [[_COMMUNITY_Module Group 15|Module Group 15]]
- [[_COMMUNITY_Module Group 16|Module Group 16]]
- [[_COMMUNITY_Module Group 17|Module Group 17]]
- [[_COMMUNITY_Module Group 18|Module Group 18]]
- [[_COMMUNITY_Module Group 19|Module Group 19]]
- [[_COMMUNITY_Module Group 20|Module Group 20]]
- [[_COMMUNITY_Module Group 21|Module Group 21]]
- [[_COMMUNITY_Module Group 22|Module Group 22]]
- [[_COMMUNITY_Module Group 23|Module Group 23]]
- [[_COMMUNITY_Module Group 24|Module Group 24]]
- [[_COMMUNITY_Module Group 25|Module Group 25]]
- [[_COMMUNITY_Module Group 27|Module Group 27]]
- [[_COMMUNITY_Module Group 28|Module Group 28]]
- [[_COMMUNITY_Module Group 29|Module Group 29]]
- [[_COMMUNITY_Module Group 30|Module Group 30]]
- [[_COMMUNITY_Module Group 31|Module Group 31]]
- [[_COMMUNITY_Module Group 32|Module Group 32]]
- [[_COMMUNITY_Module Group 33|Module Group 33]]
- [[_COMMUNITY_Module Group 34|Module Group 34]]
- [[_COMMUNITY_Module Group 36|Module Group 36]]
- [[_COMMUNITY_Module Group 39|Module Group 39]]
- [[_COMMUNITY_Module Group 40|Module Group 40]]
- [[_COMMUNITY_Module Group 42|Module Group 42]]
- [[_COMMUNITY_Module Group 43|Module Group 43]]
- [[_COMMUNITY_Module Group 44|Module Group 44]]
- [[_COMMUNITY_Module Group 45|Module Group 45]]
- [[_COMMUNITY_Module Group 95|Module Group 95]]
- [[_COMMUNITY_Module Group 96|Module Group 96]]
- [[_COMMUNITY_Module Group 97|Module Group 97]]

## God Nodes (most connected - your core abstractions)
1. `MyPrompt Design System` - 28 edges
2. `ref` - 24 edges
3. `useDashboard()` - 12 edges
4. `useCommunity()` - 10 edges
5. `Registration Form` - 9 edges
6. `Settings Page` - 9 edges
7. `Login Form` - 8 edges
8. `Dashboard Page` - 8 edges
9. `useEditorPublish()` - 8 edges
10. `Folder Structure Convention` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Folder Tree UI (.folder-item)` --semantically_similar_to--> `folders/{folderId} Collection`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `Double-Brace Variable System ({{var}})` --semantically_similar_to--> `variableValues (Prompt Template Variables)`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `useEditorPublish()` --references--> `Editor Variable Pills`  [EXTRACTED]
  src/composables/dashboard/editor/useEditorPublish.ts → raw/dashboard.html
- `EditorActionsInput` --references--> `Editor Variable Pills`  [EXTRACTED]
  src/composables/dashboard/editor/useEditorActions.ts → raw/dashboard.html
- `useCommunity()` --calls--> `ref`  [INFERRED]
  src/composables/community/useCommunity.ts → scripts/seed-public-prompts.mjs

## Hyperedges (group relationships)
- **Firestore Core Data Model (Users, Folders, Prompts, PublicPrompts)** — skills_db_users_collection, skills_db_folders_collection, skills_db_prompts_collection, skills_db_public_prompts_collection [EXTRACTED 1.00]
- **Authentication Flow (Login, Register, Password Recovery)** — raw_login_login_view, raw_register_register_view, raw_design_system_password_recovery_flow, skills_conventions_email_auth [INFERRED 0.85]
- **Shared OKLch Design Token System (all raw HTML pages)** — raw_design_system_oklch_tokens, raw_login_design_tokens, raw_design_system_design_system [INFERRED 0.95]

## Communities (98 total, 29 thin omitted)

### Community 0 - "Publish & Feedback"
Cohesion: 0.10
Nodes (29): PublishPromptInput, UpdatePublishedInput, usePublishPrompt(), { editor }, isOpen, DashboardContext, DashboardEditorContext, DashboardFeedback (+21 more)

### Community 1 - "Design System Components"
Cohesion: 0.07
Nodes (37): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Profile Card Component (.profile-card) (+29 more)

### Community 2 - "Sidebar Navigation & Prompts"
Cohesion: 0.07
Nodes (34): { filters }, Navigation Components (nav-item, folder-item, topbar), Prompt Card Component (.prompt-card), Desktop Dashboard Surface Spec, Folder Entity, Prompt Entity, Tag Entity, Template Variable Entity ({{name}}) (+26 more)

### Community 3 - "Auth & User Profile"
Cohesion: 0.08
Nodes (22): useAuth(), useLoginForm(), useRegisterForm(), useUserProfile(), app, auth, db, __dirname (+14 more)

### Community 4 - "Project Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, driver.js, firebase, @lucide/vue, @tailwindcss/vite, vue, vue-router, vuefire (+23 more)

### Community 5 - "Auth Animations & Preview"
Cohesion: 0.06
Nodes (19): AUTH_PREVIEW_TAGLINES, useAuthPreview(), TypewriterOptions, useTypewriter(), createPrivatePromptFromSource(), useForkPrompt(), auth, db (+11 more)

### Community 6 - "Auth UI & Flows"
Cohesion: 0.09
Nodes (25): Button Component (.btn), Password Recovery Flow (3-step), Login User Flow, Password Recovery User Flow, Registration User Flow, Email Field, Forgot Password Link, Google Sign-In Button (+17 more)

### Community 7 - "Project Config & Docs"
Cohesion: 0.11
Nodes (23): Firebase / Firestore, MyPrompt Tech Stack, Tailwind CSS, VueFire, MyPrompt App, Vite, Vue 3, vue-tsc (+15 more)

### Community 8 - "Community Context & Types"
Cohesion: 0.16
Nodes (12): CommunityContext, CommunityDataContext, CommunityLayoutContext, CommunityNavigationContext, useCommunity(), CommunityKey, provideCommunity(), PublicPromptWithId (+4 more)

### Community 9 - "Community Topbar"
Cohesion: 0.17
Nodes (10): { featuredRoute }, initials, { isDark, toggleTheme }, isLoggedIn, isPromptDetail, layout, { navigation }, route (+2 more)

### Community 10 - "Community Sidebar & Explore"
Cohesion: 0.20
Nodes (6): activeTag, { data }, { featuredRoute, trendingRoute, tagRoute }, isPromptDetail, navItems, route

### Community 11 - "Community Seed Data"
Cohesion: 0.29
Nodes (8): mergeWithSeedFallback(), findSeedPublicPrompt(), getSeedPublicPrompts(), isSeedOnlySlug(), SEED_TIMESTAMP, seedToForkSource(), seedToPublicPrompt(), sortPublicPrompts()

### Community 12 - "TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, noUncheckedIndexedAccess, paths, resolveJsonModule, tsBuildInfoFile, exclude, extends, include (+1 more)

### Community 15 - "Module Group 15"
Cohesion: 0.47
Nodes (3): isSafeRedirect(), pickStringQuery(), resolvePostAuthRoute()

### Community 17 - "Module Group 17"
Cohesion: 0.40
Nodes (4): SETTINGS_SECTION_LABELS, SettingsNavGroup, SettingsNavItem, SettingsSection

## Knowledge Gaps
- **162 isolated node(s):** `Email Field`, `Password Field`, `Remember Me Checkbox`, `Google Sign-In Button`, `Loading Spinner` (+157 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MyPrompt Design System` connect `Design System Components` to `Sidebar Navigation & Prompts`, `Auth UI & Flows`, `Project Config & Docs`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Why does `ref` connect `Auth & User Profile` to `Community Context & Types`, `Publish & Feedback`, `Auth Animations & Preview`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Why does `Editor Variable Pills` connect `Publish & Feedback` to `Design System Components`, `Sidebar Navigation & Prompts`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Are the 23 inferred relationships involving `ref` (e.g. with `useSettingsNavigation.ts` and `useSettings()`) actually correct?**
  _`ref` has 23 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useDashboard()` (e.g. with `usePrompts()` and `useFolders()`) actually correct?**
  _`useDashboard()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Email Field`, `Password Field`, `Remember Me Checkbox` to the rest of the system?**
  _163 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Publish & Feedback` be split into smaller, more focused modules?**
  _Cohesion score 0.10384068278805121 - nodes in this community are weakly interconnected._