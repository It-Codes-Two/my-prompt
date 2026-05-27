# Graph Report - my-prompt  (2026-05-27)

## Corpus Check
- 151 files · ~23,363 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 597 nodes · 735 edges · 108 communities (82 shown, 26 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 92 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5e57af7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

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
- [[_COMMUNITY_Module Group 67|Module Group 67]]
- [[_COMMUNITY_Module Group 74|Module Group 74]]
- [[_COMMUNITY_Module Group 79|Module Group 79]]
- [[_COMMUNITY_Module Group 95|Module Group 95]]
- [[_COMMUNITY_Module Group 96|Module Group 96]]
- [[_COMMUNITY_Module Group 97|Module Group 97]]
- [[_COMMUNITY_Community 98|Community 98]]
- [[_COMMUNITY_Community 99|Community 99]]
- [[_COMMUNITY_Community 100|Community 100]]
- [[_COMMUNITY_Community 101|Community 101]]
- [[_COMMUNITY_Community 102|Community 102]]
- [[_COMMUNITY_Community 103|Community 103]]
- [[_COMMUNITY_Community 104|Community 104]]

## God Nodes (most connected - your core abstractions)
1. `ref` - 32 edges
2. `MyPrompt Design System` - 28 edges
3. `useDashboard()` - 19 edges
4. `useCommunity()` - 13 edges
5. `EditorForm` - 11 edges
6. `MyPrompt Conventions` - 11 edges
7. `useEditorPublish()` - 10 edges
8. `Folder structure` - 10 edges
9. `usePromptEditorState()` - 9 edges
10. `useEditorActions()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Folder Tree UI (.folder-item)` --semantically_similar_to--> `folders/{folderId} Collection`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `Double-Brace Variable System ({{var}})` --semantically_similar_to--> `variableValues (Prompt Template Variables)`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `useCommunity()` --calls--> `ref`  [INFERRED]
  src/composables/community/useCommunity.ts → scripts/seed-public-prompts.mjs
- `useDashboardFilters()` --calls--> `ref`  [INFERRED]
  src/composables/dashboard/useDashboardFilters.ts → scripts/seed-public-prompts.mjs
- `useFolderManager()` --calls--> `ref`  [INFERRED]
  src/composables/dashboard/useFolderManager.ts → scripts/seed-public-prompts.mjs

## Hyperedges (group relationships)
- **Firestore Core Data Model (Users, Folders, Prompts, PublicPrompts)** — skills_db_users_collection, skills_db_folders_collection, skills_db_prompts_collection, skills_db_public_prompts_collection [EXTRACTED 1.00]
- **Authentication Flow (Login, Register, Password Recovery)** — raw_login_login_view, raw_register_register_view, raw_design_system_password_recovery_flow, skills_conventions_email_auth [INFERRED 0.85]
- **Shared OKLch Design Token System (all raw HTML pages)** — raw_design_system_oklch_tokens, raw_login_design_tokens, raw_design_system_design_system [INFERRED 0.95]

## Communities (108 total, 26 thin omitted)

### Community 0 - "Publish & Feedback"
Cohesion: 0.17
Nodes (18): DashboardContext, DashboardFilter, DashboardFiltersContext, DashboardFoldersContext, DashboardLayoutContext, DashboardSelectionContext, DashboardUserContext, useDashboard() (+10 more)

### Community 1 - "Design System Components"
Cohesion: 0.12
Nodes (20): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Profile Card Component (.profile-card) (+12 more)

### Community 2 - "Sidebar Navigation & Prompts"
Cohesion: 0.15
Nodes (14): Prompt Card Component (.prompt-card), Snackbar / Toast Component (.snackbar), Desktop Dashboard Surface Spec, Prompt Entity, Template Variable Entity ({{name}}), Prompt Management Flow (create/edit/copy/delete), Prompt Editor Panel, Editor Action Buttons (Copy/Save/Duplicate/Delete) (+6 more)

### Community 3 - "Auth & User Profile"
Cohesion: 0.06
Nodes (33): useAuth(), useForgotPasswordForm(), useLoginForm(), useRegisterForm(), useCommunityPromptActions(), useCommunityPromptDetail(), createPrivatePromptFromSource(), useForkPrompt() (+25 more)

### Community 4 - "Project Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, driver.js, firebase, @lucide/vue, tailwindcss, @tailwindcss/vite, vue, vue-router (+24 more)

### Community 5 - "Auth Animations & Preview"
Cohesion: 0.07
Nodes (19): AUTH_PREVIEW_PROMPTS, AUTH_PREVIEW_TAGLINES, parsePromptSegments(), useAuthPreview(), TypewriterOptions, useTypewriter(), auth, db (+11 more)

### Community 6 - "Auth UI & Flows"
Cohesion: 0.09
Nodes (27): Button Component (.btn), Password Recovery Flow (3-step), Login User Flow, Password Recovery User Flow, Registration User Flow, New Prompt Button, Dashboard Topbar, Email Field (+19 more)

### Community 7 - "Project Config & Docs"
Cohesion: 0.06
Nodes (38): Architecture, Conventions, Database, Firebase / Firestore, Project: MyPrompt, Stack, Tailwind CSS, VueFire (+30 more)

### Community 8 - "Community Context & Types"
Cohesion: 0.18
Nodes (17): CommunityContext, CommunityDataContext, CommunityLayoutContext, CommunityNavigationContext, filterBySearch(), usageScore(), useCommunity(), CommunityKey (+9 more)

### Community 9 - "Community Topbar"
Cohesion: 0.15
Nodes (10): { featuredRoute }, initials, { isDark, toggleTheme }, isLoggedIn, isPromptDetail, layout, { navigation }, route (+2 more)

### Community 10 - "Community Sidebar & Explore"
Cohesion: 0.18
Nodes (7): activeTag, { data }, { featuredRoute, trendingRoute, tagRoute }, isExploreActive, isPromptDetail, navItems, route

### Community 11 - "Community Seed Data"
Cohesion: 0.23
Nodes (10): mergeWithSeedFallback(), COMMUNITY_SEED_PROMPTS, CommunitySeedPrompt, findSeedPublicPrompt(), getSeedPublicPrompts(), isSeedOnlySlug(), SEED_TIMESTAMP, seedToForkSource() (+2 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, noUncheckedIndexedAccess, paths, resolveJsonModule, tsBuildInfoFile, exclude, extends, include (+1 more)

### Community 15 - "Module Group 15"
Cohesion: 0.47
Nodes (3): isSafeRedirect(), pickStringQuery(), resolvePostAuthRoute()

### Community 17 - "Module Group 17"
Cohesion: 0.33
Nodes (5): SETTINGS_NAV_GROUPS, SETTINGS_SECTION_LABELS, SettingsNavGroup, SettingsNavItem, SettingsSection

### Community 22 - "Module Group 22"
Cohesion: 0.50
Nodes (4): COMMUNITY_CATEGORIES, CommunityCategory, findCategoryBySlug(), promptMatchesCategory()

### Community 23 - "Module Group 23"
Cohesion: 0.40
Nodes (4): COMMUNITY_MY_PROMPTS, COMMUNITY_NAV_ITEMS, CommunityNavItem, CommunitySection

### Community 25 - "Module Group 25"
Cohesion: 0.14
Nodes (6): currentUser, isLoggedIn, { layout }, displayName, { user }, isCommunityRoute

### Community 67 - "Module Group 67"
Cohesion: 0.29
Nodes (5): categoryRestPrompts, categoryTopPrompts, description, emptyMessage, emptyTitle

### Community 74 - "Module Group 74"
Cohesion: 0.20
Nodes (19): { editor }, isOpen, DashboardEditorContext, DashboardFeedback, usePromptEditorState(), EditorForm, EditorFormFields, PromptEditorDeps (+11 more)

### Community 79 - "Module Group 79"
Cohesion: 0.17
Nodes (11): code:ts (interface User {), code:ts (interface Folder {), code:ts (interface Prompt {), code:ts (type PublicPromptStatus = 'published' | 'draft'), code:block5 (match /publicPrompts/{slug} {), DB Schema Firestore, Firestore rules (configure in Firebase Console), folders/{folderId} (+3 more)

### Community 98 - "Community 98"
Cohesion: 0.17
Nodes (11): ., code:sh (npm install), code:sh (npm run dev), code:sh (npm run build), Compile and Hot-Reload for Development, Customize configuration, Project Setup, Recommended Browser Setup (+3 more)

### Community 99 - "Community 99"
Cohesion: 0.24
Nodes (10): User Entity, Sidebar Footer (User Info), API Key Management, Avatar Block (Profile), Danger Zone Section, Integrations Settings Section, Notifications Settings Section, Settings Page (+2 more)

### Community 100 - "Community 100"
Cohesion: 0.22
Nodes (9): Toggle Switch Component (.switch), Surface Specifications (Desktop/Extension/Mobile), Accent Color Picker, Appearance Settings Section, Browser Extension Integration, Danger Zone (Export/Delete Account), Font Size Select, Settings Page (raw/settings.html) (+1 more)

### Community 101 - "Community 101"
Cohesion: 0.25
Nodes (8): Navigation Components (nav-item, folder-item, topbar), Folder Entity, Tag Entity, Editor Tags Section, Folder Navigation Tree, Dashboard Sidebar, Sidebar Search Input, Tag Navigation

### Community 102 - "Community 102"
Cohesion: 0.38
Nodes (7): Firestore Security Rules, folders/{folderId} Collection, prompts/{promptId} Collection, PublicPromptStatus (published|draft), publicPrompts/{slug} Collection, users/{uid} Collection, variableValues (Prompt Template Variables)

### Community 103 - "Community 103"
Cohesion: 0.40
Nodes (3): { filters }, route, router

### Community 104 - "Community 104"
Cohesion: 0.83
Nodes (3): PublishPromptInput, UpdatePublishedInput, usePublishPrompt()

## Knowledge Gaps
- **200 isolated node(s):** `files`, `references`, `extends`, `include`, `exclude` (+195 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ref` connect `Auth & User Profile` to `Community Context & Types`, `Publish & Feedback`, `Module Group 74`, `Auth Animations & Preview`?**
  _High betweenness centrality (0.192) - this node is a cross-community bridge._
- **Why does `MyPrompt Design System` connect `Design System Components` to `Sidebar Navigation & Prompts`, `Community 100`, `Community 101`, `Auth UI & Flows`, `Project Config & Docs`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Why does `Editor Variable Pills` connect `Module Group 74` to `Design System Components`, `Sidebar Navigation & Prompts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Are the 31 inferred relationships involving `ref` (e.g. with `useSettingsNavigation()` and `useSettings()`) actually correct?**
  _`ref` has 31 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useDashboard()` (e.g. with `usePrompts()` and `useFolders()`) actually correct?**
  _`useDashboard()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `files`, `references`, `extends` to the rest of the system?**
  _201 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Design System Components` be split into smaller, more focused modules?**
  _Cohesion score 0.12105263157894737 - nodes in this community are weakly interconnected._