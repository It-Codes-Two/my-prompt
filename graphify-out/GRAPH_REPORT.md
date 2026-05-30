# Graph Report - .  (2026-05-30)

## Corpus Check
- 224 files · ~45,298 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 903 nodes · 1096 edges · 128 communities (84 shown, 44 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Extension Auth Background|Extension Auth Background]]
- [[_COMMUNITY_Community Publish & Nav|Community Publish & Nav]]
- [[_COMMUNITY_CLAUDE.md Architecture Docs|CLAUDE.md Architecture Docs]]
- [[_COMMUNITY_Firestore Schema Concepts|Firestore Schema Concepts]]
- [[_COMMUNITY_Auth Composables|Auth Composables]]
- [[_COMMUNITY_Extension Content Script Bridge|Extension Content Script Bridge]]
- [[_COMMUNITY_Community Type Definitions|Community Type Definitions]]
- [[_COMMUNITY_Root Dev Dependencies|Root Dev Dependencies]]
- [[_COMMUNITY_Chrome Extension Manifest|Chrome Extension Manifest]]
- [[_COMMUNITY_Extension Dependencies|Extension Dependencies]]
- [[_COMMUNITY_Dashboard Filter & Tests|Dashboard Filter & Tests]]
- [[_COMMUNITY_Design System Components|Design System Components]]
- [[_COMMUNITY_Auth Tests|Auth Tests]]
- [[_COMMUNITY_Login UI & Buttons|Login UI & Buttons]]
- [[_COMMUNITY_Prompt Card & Entities|Prompt Card & Entities]]
- [[_COMMUNITY_Prompt Variables System|Prompt Variables System]]
- [[_COMMUNITY_Dashboard Sidebar State|Dashboard Sidebar State]]
- [[_COMMUNITY_Extension TypeScript Config|Extension TypeScript Config]]
- [[_COMMUNITY_Community Topbar|Community Topbar]]
- [[_COMMUNITY_Community Main Content|Community Main Content]]
- [[_COMMUNITY_Content Script Trigger Button|Content Script Trigger Button]]
- [[_COMMUNITY_E2E Test Specs|E2E Test Specs]]
- [[_COMMUNITY_README Documentation|README Documentation]]
- [[_COMMUNITY_Database Schema Docs|Database Schema Docs]]
- [[_COMMUNITY_Community Sidebar Explore|Community Sidebar Explore]]
- [[_COMMUNITY_User Entity & Settings API|User Entity & Settings API]]
- [[_COMMUNITY_TypeScript App Config|TypeScript App Config]]
- [[_COMMUNITY_Community Seed Data|Community Seed Data]]
- [[_COMMUNITY_Community Sidebar Navigation|Community Sidebar Navigation]]
- [[_COMMUNITY_Dashboard Folder List|Dashboard Folder List]]
- [[_COMMUNITY_Design System Settings UI|Design System Settings UI]]
- [[_COMMUNITY_Settings Notifications Panel|Settings Notifications Panel]]
- [[_COMMUNITY_Prompt Card Actions|Prompt Card Actions]]
- [[_COMMUNITY_Router & App Header|Router & App Header]]
- [[_COMMUNITY_Brand Identity|Brand Identity]]
- [[_COMMUNITY_Password Strength Composable|Password Strength Composable]]
- [[_COMMUNITY_Community Category Constants|Community Category Constants]]
- [[_COMMUNITY_Auth Flows|Auth Flows]]
- [[_COMMUNITY_Design Tokens OKLCH|Design Tokens OKLCH]]
- [[_COMMUNITY_Dashboard Main Column|Dashboard Main Column]]
- [[_COMMUNITY_Slugify Utility|Slugify Utility]]
- [[_COMMUNITY_Extension Icon Branding|Extension Icon Branding]]
- [[_COMMUNITY_Extension Message Flow|Extension Message Flow]]
- [[_COMMUNITY_Extension Icons 32px|Extension Icons 32px]]
- [[_COMMUNITY_Community Route Helpers|Community Route Helpers]]
- [[_COMMUNITY_Seed Adapter Tests|Seed Adapter Tests]]
- [[_COMMUNITY_TimeAgo Utility|TimeAgo Utility]]
- [[_COMMUNITY_Settings View|Settings View]]
- [[_COMMUNITY_Prompt Drag Composable|Prompt Drag Composable]]
- [[_COMMUNITY_Claude Settings Hooks|Claude Settings Hooks]]
- [[_COMMUNITY_Claude Settings Permissions|Claude Settings Permissions]]
- [[_COMMUNITY_Community Layout & Panel|Community Layout & Panel]]
- [[_COMMUNITY_Firestore Indexes Config|Firestore Indexes Config]]
- [[_COMMUNITY_Extension Icons 1648px|Extension Icons 16/48px]]
- [[_COMMUNITY_Test Configuration|Test Configuration]]
- [[_COMMUNITY_Branding Constants|Branding Constants]]
- [[_COMMUNITY_Test Results State|Test Results State]]
- [[_COMMUNITY_TypeScript Config References|TypeScript Config References]]
- [[_COMMUNITY_Resizable Sidebar Shell|Resizable Sidebar Shell]]
- [[_COMMUNITY_Community Sidebar Search|Community Sidebar Search]]
- [[_COMMUNITY_Auth Redirect Routes|Auth Redirect Routes]]
- [[_COMMUNITY_Dashboard Community Column|Dashboard Community Column]]
- [[_COMMUNITY_Prompt Editor Variables Panel|Prompt Editor Variables Panel]]
- [[_COMMUNITY_Web App Entry Point|Web App Entry Point]]
- [[_COMMUNITY_App Header Component|App Header Component]]
- [[_COMMUNITY_Settings Layout|Settings Layout]]
- [[_COMMUNITY_App Root Component|App Root Component]]
- [[_COMMUNITY_VSCode Config|VSCode Config]]
- [[_COMMUNITY_Fork Prompt Query|Fork Prompt Query]]
- [[_COMMUNITY_Post-Logout Route|Post-Logout Route]]
- [[_COMMUNITY_Login Register Link|Login Register Link]]
- [[_COMMUNITY_Register Login Link|Register Login Link]]
- [[_COMMUNITY_Settings Back Link|Settings Back Link]]
- [[_COMMUNITY_Lucide Icons Convention|Lucide Icons Convention]]
- [[_COMMUNITY_Root Package Project|Root Package Project]]
- [[_COMMUNITY_Vue Core Dependency|Vue Core Dependency]]
- [[_COMMUNITY_VueFire Dependency|VueFire Dependency]]
- [[_COMMUNITY_Tailwind CSS Dependency|Tailwind CSS Dependency]]
- [[_COMMUNITY_Vue Router Dependency|Vue Router Dependency]]
- [[_COMMUNITY_Fork Auth Route Builder|Fork Auth Route Builder]]
- [[_COMMUNITY_Logo Source Constant|Logo Source Constant]]
- [[_COMMUNITY_withSetup Test Helper|withSetup Test Helper]]
- [[_COMMUNITY_Toggle UI (Extension)|Toggle UI (Extension)]]
- [[_COMMUNITY_Button UI (Extension)|Button UI (Extension)]]
- [[_COMMUNITY_Password Strength UI|Password Strength UI]]
- [[_COMMUNITY_Base Input UI|Base Input UI]]
- [[_COMMUNITY_Public Layout (Web)|Public Layout (Web)]]
- [[_COMMUNITY_Dashboard Welcome|Dashboard Welcome]]
- [[_COMMUNITY_Prompt Editor Content|Prompt Editor Content]]
- [[_COMMUNITY_App Types Index|App Types Index]]
- [[_COMMUNITY_Shared User Type|Shared User Type]]

## God Nodes (most connected - your core abstractions)
1. `MyPrompt Design System` - 28 edges
2. `useDashboardFilters spec` - 25 edges
3. `ref` - 24 edges
4. `useCommunity()` - 22 edges
5. `Dashboard Sidebar` - 19 edges
6. `BrowsePromptsView` - 16 edges
7. `useEditorPublish` - 15 edges
8. `BrowseFoldersView` - 15 edges
9. `scripts` - 14 edges
10. `useEditorActions()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Dashboard Sidebar` --calls--> `setTagFilter function`  [EXTRACTED]
  raw/dashboard.html → src/composables/dashboard/useDashboardFilters.ts
- `Folder Tree UI (.folder-item)` --semantically_similar_to--> `folders/{folderId} Collection`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `Double-Brace Variable System ({{var}})` --semantically_similar_to--> `variableValues (Prompt Template Variables)`  [INFERRED] [semantically similar]
  raw/myprompt-design-system.html → .claude/skills/db.md
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `timeAgo unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/timeAgo.spec.ts
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `communitySeedAdapter unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/communitySeedAdapter.spec.ts

## Hyperedges (group relationships)
- **Firebase infrastructure layer** — config_firebase_config, config_firebase_db, config_firebase_auth, config_firebase_storage, config_firebase_collection_refs [EXTRACTED 1.00]
- **Auth layout with preview panel** — pages_authlayout_component, pages_authpromptpreview_component, types_index_authpreviewprompt [INFERRED 0.85]
- **Community sidebar layout composition** — community_communitysidebar_component, community_communitysidebarexplore_component, community_communitysidebarfooter_component [EXTRACTED 1.00]
- **Dashboard sidebar full composition** — dashboard_dashboardsidebar_component, dashboard_dashboardsidebarlibrary_component, dashboard_dashboardsidebarfolders_component, dashboard_dashboardsidebarauthbanner_component, community_communitysidebarexplore_component [EXTRACTED 1.00]
- **Prompt publish action flow** — dashboard_prompteditoractions_component, dashboard_prompteditorpublishmenu_component, types_index_publicprompt [INFERRED 0.85]
- **Auth form composables share useAuth + useAuthRedirect** — auth_useloginform_composable, auth_useregisterform_composable, auth_useauth_composable, auth_useauthredirect_resolvepostauthroute [EXTRACTED 1.00]
- **DashboardContext aggregates all dashboard sub-contexts** — dashboard_types_dashboardcontext, dashboard_types_dashboardusercontext, dashboard_types_dashboardfilterscontext, dashboard_types_dashboardselectioncontext, dashboard_types_dashboardeditorcontext, dashboard_types_dashboardfolderscontext, dashboard_types_dashboardlayoutcontext [EXTRACTED 1.00]
- **Dashboard filter system** — dashboard_usedashboardfilters_composable, dashboard_usedashboardfilters_filtered_prompts, dashboard_usedashboardfilters_all_tags, dashboard_dashboardsidebartags_component, e2e_prompt_spec [INFERRED 0.85]
- **Prompt publishing flow: editor -> useEditorPublish -> usePublishPrompt -> Firestore** — dashboard_editor_useeditorpublish_composable, community_usepublishprompt_composable, root_packagejson_dep_firebase [EXTRACTED 1.00]
- **useSettings orchestrates useUserProfile + useAuth + useTheme** — settings_usesettings_composable, data_useuserprofile_composable, auth_useauth_composable [EXTRACTED 1.00]
- **Unit test suite** — tests_timeago_spec, tests_communityseedadapter_spec, tests_slugify_spec, concept_testing_rule [INFERRED 0.85]
- **Publish to Community flow** — editor_useeditorpublish_composable, dashboard_publishpromptmodal_component, ui_basemodal_component, e2e_publish_spec [INFERRED 0.85]
- **Firestore Core Data Model (Users, Folders, Prompts, PublicPrompts)** — skills_db_users_collection, skills_db_folders_collection, skills_db_prompts_collection, skills_db_public_prompts_collection [EXTRACTED 1.00]
- **Brand visual assets** — public_logo_brand_full, public_logo_dark_brand, public_logo_small_brand, public_logo_small_dark_brand, public_favicon_brand, concept_brand_identity, ui_applogo_component [INFERRED 0.95]
- **Extension Message Flow: triggerButton → background → popup** — content_triggerbutton_triggerbutton, content_index_openpopup, background_index_backgroundworker, composables_usecontentscript_usecontentscript [INFERRED 0.90]

## Communities (128 total, 44 thin omitted)

### Community 0 - "Extension Auth Background"
Cohesion: 0.06
Nodes (49): StoredAuthUser, MyPrompt Monorepo Architecture, authReady, currentUser, login(), logout(), StoredUser, FolderWithId (+41 more)

### Community 1 - "Community Publish & Nav"
Cohesion: 0.06
Nodes (51): PublishPromptInput, UpdatePublishedInput, usePublishPrompt(), DASHBOARD_NAV_ITEMS, { editor }, isOpen, EditorPublish type, { editor, folders } (+43 more)

### Community 2 - "CLAUDE.md Architecture Docs"
Cohesion: 0.05
Nodes (47): Architecture, Conventions, Database, Firebase / Firestore, Project: MyPrompt, Stack, Tailwind CSS, VueFire (+39 more)

### Community 3 - "Firestore Schema Concepts"
Cohesion: 0.07
Nodes (29): Firestore schema convention, Tech stack: Vue3+TS+Firebase+Tailwind, Testing rule: run npm run test:all after changes, auth, Firestore collection ref helpers, Firebase config & refs, db, firebaseApp (+21 more)

### Community 4 - "Auth Composables"
Cohesion: 0.07
Nodes (29): useAuth(), AUTH_PREVIEW_TAGLINES, useAuthPreview(), useLoginForm(), TypewriterOptions, useTypewriter(), SETTINGS_SECTION_LABELS, SettingsNavGroup (+21 more)

### Community 5 - "Extension Content Script Bridge"
Cohesion: 0.08
Nodes (21): getActiveTabId(), getTextFromActiveTab(), injectTextToActiveTab(), Extension message protocol (popup <-> content <-> background), PLATFORM_MAP, findInput(), getText(), injectText() (+13 more)

### Community 6 - "Community Type Definitions"
Cohesion: 0.08
Nodes (27): CommunityContext, CommunityDataContext, CommunityLayoutContext, CommunityNavigationContext, useCommunity composable, useCommunity(), CommunityKey, provideCommunity() (+19 more)

### Community 7 - "Root Dev Dependencies"
Cohesion: 0.06
Nodes (35): devDependencies, jsdom, npm-run-all2, @playwright/test, @tsconfig/node24, @types/node, typescript, vite (+27 more)

### Community 8 - "Chrome Extension Manifest"
Cohesion: 0.10
Nodes (23): action, default_icon, default_popup, background, service_worker, type, browser_specific_settings, gecko (+15 more)

### Community 9 - "Extension Dependencies"
Cohesion: 0.08
Nodes (23): dependencies, firebase, @lucide/vue, vue, devDependencies, tailwindcss, @tailwindcss/vite, @types/chrome (+15 more)

### Community 10 - "Dashboard Filter & Tests"
Cohesion: 0.10
Nodes (23): useDashboardFilters spec, allTags computed, useDashboardFilters composable, setTagFilter function, { activeFilter, activeFolderId, activeTag, setFolderFilter, setTagFilter, setFilter }, { allTags }, clear, { filteredPrompts } (+15 more)

### Community 11 - "Design System Components"
Cohesion: 0.11
Nodes (21): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Navigation Components (nav-item, folder-item, topbar) (+13 more)

### Community 12 - "Auth Tests"
Cohesion: 0.15
Nodes (15): useLoginForm spec, useRegisterForm spec, useAuth composable, mapAuthError function, isSafeRedirect(), pickStringQuery(), resolvePostAuthRoute(), useLoginForm composable (+7 more)

### Community 13 - "Login UI & Buttons"
Cohesion: 0.12
Nodes (19): Button Component (.btn), Password Recovery Flow (3-step), Email Field, Forgot Password Link, Google Sign-In Button, Login Button (Primary), Login Form, Password Field (+11 more)

### Community 14 - "Prompt Card & Entities"
Cohesion: 0.12
Nodes (18): Prompt Card Component (.prompt-card), Snackbar / Toast Component (.snackbar), Desktop Dashboard Surface Spec, Prompt Entity, Tag Entity, Template Variable Entity ({{name}}), Prompt Management Flow (create/edit/copy/delete), Prompt Editor Panel (+10 more)

### Community 15 - "Prompt Variables System"
Cohesion: 0.19
Nodes (16): useContentScript (popup-content bridge), Platform Map (content script dispatch), usePromptVariables spec, escapeRegExp(), extractVariables(), fillPromptTemplate(), removeVariableFromContent(), syncVariableValues() (+8 more)

### Community 16 - "Dashboard Sidebar State"
Cohesion: 0.12
Nodes (13): currentUser, isLoggedIn, { layout }, displayName, { user }, { filters }, route, router (+5 more)

### Community 17 - "Extension TypeScript Config"
Cohesion: 0.13
Nodes (14): compilerOptions, jsx, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, resolveJsonModule (+6 more)

### Community 18 - "Community Topbar"
Cohesion: 0.14
Nodes (11): { featuredRoute }, initials, { isDark, toggleTheme }, isLoggedIn, isPromptDetail, layout, { logout }, { navigation } (+3 more)

### Community 19 - "Community Main Content"
Cohesion: 0.17
Nodes (12): CommunityHeroCard component, categoryRestPrompts, categoryTopPrompts, CommunityMainContent component, description, emptyMessage, emptyTitle, CommunityPromptCard component (+4 more)

### Community 20 - "Content Script Trigger Button"
Cohesion: 0.27
Nodes (10): createButton(), findComposerBox(), findPromptInput(), initTriggerButton(), inject(), INPUT_SELECTORS, isVisible(), position() (+2 more)

### Community 21 - "E2E Test Specs"
Cohesion: 0.26
Nodes (6): firstCard, titleInput, dismissTour(), loginAndSkipTour(), content, titleInput

### Community 22 - "README Documentation"
Cohesion: 0.17
Nodes (11): ., code:sh (npm install), code:sh (npm run dev), code:sh (npm run build), Compile and Hot-Reload for Development, Customize configuration, Project Setup, Recommended Browser Setup (+3 more)

### Community 23 - "Database Schema Docs"
Cohesion: 0.17
Nodes (11): code:ts (interface User {), code:ts (interface Folder {), code:ts (interface Prompt {), code:ts (type PublicPromptStatus = 'published' | 'draft'), code:block5 (match /publicPrompts/{slug} {), DB Schema Firestore, Firestore rules (configure in Firebase Console), folders/{folderId} (+3 more)

### Community 24 - "Community Sidebar Explore"
Cohesion: 0.18
Nodes (7): activeTag, { data }, { featuredRoute, trendingRoute, tagRoute }, isExploreActive, isPromptDetail, navItems, route

### Community 25 - "User Entity & Settings API"
Cohesion: 0.24
Nodes (10): User Entity, Sidebar Footer (User Info), API Key Management, Avatar Block (Profile), Danger Zone Section, Integrations Settings Section, Notifications Settings Section, Settings Page (+2 more)

### Community 26 - "TypeScript App Config"
Cohesion: 0.20
Nodes (9): compilerOptions, noUncheckedIndexedAccess, paths, resolveJsonModule, tsBuildInfoFile, exclude, extends, include (+1 more)

### Community 27 - "Community Seed Data"
Cohesion: 0.36
Nodes (8): mergeWithSeedFallback(), findSeedPublicPrompt, getSeedPublicPrompts, isSeedOnlySlug, SEED_TIMESTAMP, seedToForkSource(), seedToPublicPrompt(), sortPublicPrompts()

### Community 28 - "Community Sidebar Navigation"
Cohesion: 0.25
Nodes (6): CommunitySidebar component, COMMUNITY_MY_PROMPTS, CommunitySection, DashboardSidebar component, DashboardSidebarAuthBanner component, isCommunityRoute

### Community 29 - "Dashboard Folder List"
Cohesion: 0.36
Nodes (7): DashboardSidebarFolders component, DashboardPromptList component, Folder, Prompt, User, Folder, Prompt

### Community 30 - "Design System Settings UI"
Cohesion: 0.22
Nodes (9): Toggle Switch Component (.switch), Surface Specifications (Desktop/Extension/Mobile), Accent Color Picker, Appearance Settings Section, Browser Extension Integration, Danger Zone (Export/Delete Account), Font Size Select, Settings Page (raw/settings.html) (+1 more)

### Community 31 - "Settings Notifications Panel"
Cohesion: 0.22
Nodes (3): { notifPush, notifEmail, notifSounds }, values, SettingsPanel

### Community 33 - "Router & App Header"
Cohesion: 0.29
Nodes (6): CommunityTopbar component, AppHeader component, beforeEach navigation guard, router, SettingsProfilePanel component, User

### Community 34 - "Brand Identity"
Cohesion: 0.48
Nodes (7): MyPrompt visual brand identity, MyPrompt favicon, MyPrompt full logo (light), MyPrompt full logo dark variant, MyPrompt small logo (light), MyPrompt small logo dark variant, AppLogo

### Community 35 - "Password Strength Composable"
Cohesion: 0.33
Nodes (6): usePasswordStrength spec, usePasswordStrength composable, password, { score }, { score, label }, { segmentColor }

### Community 36 - "Community Category Constants"
Cohesion: 0.40
Nodes (5): findCategoryBySlug(), promptMatchesCategory(), cases, cat, slugs

### Community 37 - "Auth Flows"
Cohesion: 0.40
Nodes (6): Login User Flow, Password Recovery User Flow, Registration User Flow, Login Page, Theme Toggle Button (Login), Register Page

### Community 38 - "Design Tokens OKLCH"
Cohesion: 0.47
Nodes (6): OKLch Color Token System, CSS Design Tokens (login), Login Page (raw/login.html), Theme Toggle (dark/light via data-theme), Register Page (raw/register.html), Email + Password Auth Only

### Community 39 - "Dashboard Main Column"
Cohesion: 0.40
Nodes (3): DashboardMainColumn, showEditor, showList

### Community 40 - "Slugify Utility"
Cohesion: 0.70
Nodes (3): long, buildCandidateSlug(), slugify()

### Community 41 - "Extension Icon Branding"
Cohesion: 0.40
Nodes (5): Brand Identity: MyPrompt extension icon, Blue Forward Slash Icon Design, Chrome Extension Branding, icon128.png — Extension App Icon (128x128), Visual Design: Bold blue diagonal slash with faded grey M lettermark

### Community 42 - "Extension Message Flow"
Cohesion: 0.50
Nodes (4): Firebase Auth → chrome.storage.local sync, Background Service Worker, OPEN_POPUP Chrome Message, triggerButton (floating inject)

### Community 43 - "Extension Icons 32px"
Cohesion: 0.50
Nodes (4): icon32.png - Extension Icon 32x32, Pen/Pencil Icon Symbol, Blue Diagonal Bar Slash Icon, Writing/Editing/Prompt Creation Concept

### Community 45 - "Seed Adapter Tests"
Cohesion: 0.50
Nodes (3): original, prompts, sorted

### Community 48 - "Prompt Drag Composable"
Cohesion: 0.67
Nodes (3): getPromptIdFromDragEvent(), PROMPT_DRAG_MIME, setPromptDragData()

### Community 53 - "Extension Icons 16/48px"
Cohesion: 0.67
Nodes (3): icon16.png - Extension Icon 16x16, Extension Icon 16x16 Visual Design, icon48.png - Extension Icon 48x48

### Community 54 - "Test Configuration"
Cohesion: 0.67
Nodes (3): Playwright E2E config, test:all script (vitest + playwright), Vitest unit config

## Ambiguous Edges - Review These
- `useEditorDeleteModal()` → `DASHBOARD_NAV_ITEMS`  [AMBIGUOUS]
  src/constants/dashboardNav.ts · relation: conceptually_related_to
- `slugify()` → `usePromptVariables (re-export)`  [AMBIGUOUS]
  src/composables/data/usePromptVariables.ts · relation: conceptually_related_to

## Knowledge Gaps
- **369 isolated node(s):** `files`, `references`, `extends`, `include`, `exclude` (+364 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `useEditorDeleteModal()` and `DASHBOARD_NAV_ITEMS`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `slugify()` and `usePromptVariables (re-export)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `MyPrompt Design System` connect `Design System Components` to `Design Tokens OKLCH`, `Login UI & Buttons`, `Prompt Card & Entities`, `Design System Settings UI`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Why does `ref` connect `Auth Composables` to `Community Publish & Nav`, `Firestore Schema Concepts`, `Community Type Definitions`, `Dashboard Filter & Tests`, `Auth Tests`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `Editor Variable Pills` connect `Community Publish & Nav` to `Design System Components`, `Prompt Card & Entities`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Are the 23 inferred relationships involving `ref` (e.g. with `useRegisterForm spec` and `useAuth()`) actually correct?**
  _`ref` has 23 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useCommunity()` (e.g. with `useCommunity composable` and `ref`) actually correct?**
  _`useCommunity()` has 2 INFERRED edges - model-reasoned connections that need verification._