# Graph Report - .  (2026-05-28)

## Corpus Check
- 69 files · ~38,441 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 674 nodes · 756 edges · 117 communities (80 shown, 37 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 128 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_UI Components & Design System|UI Components & Design System]]
- [[_COMMUNITY_Project Dependencies|Project Dependencies]]
- [[_COMMUNITY_Dashboard Sidebar & Auth UI|Dashboard Sidebar & Auth UI]]
- [[_COMMUNITY_Publish & Editor Actions|Publish & Editor Actions]]
- [[_COMMUNITY_Auth & Marketing UI|Auth & Marketing UI]]
- [[_COMMUNITY_Data Layer & Firebase|Data Layer & Firebase]]
- [[_COMMUNITY_Project Documentation|Project Documentation]]
- [[_COMMUNITY_Auth Flows & Forms|Auth Flows & Forms]]
- [[_COMMUNITY_Dashboard Filters & Tests|Dashboard Filters & Tests]]
- [[_COMMUNITY_Community Exploration|Community Exploration]]
- [[_COMMUNITY_Auth Composables & Tests|Auth Composables & Tests]]
- [[_COMMUNITY_Community Topbar|Community Topbar]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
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
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 98|Community 98]]
- [[_COMMUNITY_Community 99|Community 99]]
- [[_COMMUNITY_Community 100|Community 100]]
- [[_COMMUNITY_Community 101|Community 101]]
- [[_COMMUNITY_Community 102|Community 102]]
- [[_COMMUNITY_Community 104|Community 104]]
- [[_COMMUNITY_Community 109|Community 109]]
- [[_COMMUNITY_Community 110|Community 110]]
- [[_COMMUNITY_Community 111|Community 111]]
- [[_COMMUNITY_Community 112|Community 112]]
- [[_COMMUNITY_Community 113|Community 113]]
- [[_COMMUNITY_Community 114|Community 114]]
- [[_COMMUNITY_Community 115|Community 115]]
- [[_COMMUNITY_Community 116|Community 116]]

## God Nodes (most connected - your core abstractions)
1. `MyPrompt Design System` - 28 edges
2. `useDashboardFilters spec` - 25 edges
3. `ref` - 24 edges
4. `useCommunity()` - 22 edges
5. `Dashboard Sidebar` - 19 edges
6. `useEditorPublish` - 15 edges
7. `scripts` - 13 edges
8. `useDashboard()` - 12 edges
9. `MyPrompt Conventions` - 11 edges
10. `DashboardContext` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `slugify unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/slugify.spec.ts
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `timeAgo unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/timeAgo.spec.ts
- `Testing rule: run npm run test:all after changes` --conceptually_related_to--> `communitySeedAdapter unit tests`  [INFERRED]
  CLAUDE.md → src/utils/__tests__/communitySeedAdapter.spec.ts
- `Tech stack: Vue3+TS+Firebase+Tailwind` --conceptually_related_to--> `Firebase config & refs`  [INFERRED]
  CLAUDE.md → src/config/firebase.ts
- `Dashboard Sidebar` --calls--> `allTags computed`  [EXTRACTED]
  raw/dashboard.html → src/composables/dashboard/useDashboardFilters.ts

## Hyperedges (group relationships)
- **Auth form composables share useAuth + useAuthRedirect** — auth_useloginform_composable, auth_useregisterform_composable, auth_useauth_composable, auth_useauthredirect_resolvepostauthroute [EXTRACTED 1.00]
- **DashboardContext aggregates all dashboard sub-contexts** — dashboard_types_dashboardcontext, dashboard_types_dashboardusercontext, dashboard_types_dashboardfilterscontext, dashboard_types_dashboardselectioncontext, dashboard_types_dashboardeditorcontext, dashboard_types_dashboardfolderscontext, dashboard_types_dashboardlayoutcontext [EXTRACTED 1.00]
- **Prompt publishing flow: editor -> useEditorPublish -> usePublishPrompt -> Firestore** — dashboard_editor_useeditorpublish_composable, community_usepublishprompt_composable, root_packagejson_dep_firebase [EXTRACTED 1.00]
- **useSettings orchestrates useUserProfile + useAuth + useTheme** — settings_usesettings_composable, data_useuserprofile_composable, auth_useauth_composable [EXTRACTED 1.00]
- **Community sidebar layout composition** — community_communitysidebar_component, community_communitysidebarexplore_component, community_communitysidebarfooter_component [EXTRACTED 1.00]
- **Community main content prompt display** — community_communitymaincontent_component, community_communityherocard_component, community_communitypromptcard_component [EXTRACTED 1.00]
- **Dashboard sidebar full composition** — dashboard_dashboardsidebar_component, dashboard_dashboardsidebarlibrary_component, dashboard_dashboardsidebarfolders_component, dashboard_dashboardsidebarauthbanner_component, community_communitysidebarexplore_component [EXTRACTED 1.00]
- **Auth layout with preview panel** — pages_authlayout_component, pages_authpromptpreview_component, types_index_authpreviewprompt [INFERRED 0.85]
- **Prompt publish action flow** — dashboard_prompteditoractions_component, dashboard_prompteditorpublishmenu_component, types_index_publicprompt [INFERRED 0.85]
- **Core Firestore data types** — types_index_user, types_index_folder, types_index_prompt, types_index_publicprompt [EXTRACTED 1.00]
- **Publish to Community flow** — editor_useeditorpublish_composable, dashboard_publishpromptmodal_component, ui_basemodal_component, e2e_publish_spec [INFERRED 0.85]
- **Dashboard filter system** — dashboard_usedashboardfilters_composable, dashboard_usedashboardfilters_filtered_prompts, dashboard_usedashboardfilters_all_tags, dashboard_dashboardsidebartags_component, e2e_prompt_spec [INFERRED 0.85]
- **Firebase infrastructure layer** — config_firebase_config, config_firebase_db, config_firebase_auth, config_firebase_storage, config_firebase_collection_refs [EXTRACTED 1.00]
- **E2E test suite** — e2e_helpers, e2e_auth_spec, e2e_community_spec, e2e_editor_spec, e2e_publish_spec, e2e_prompt_spec [EXTRACTED 1.00]
- **Brand visual assets** — public_logo_brand_full, public_logo_dark_brand, public_logo_small_brand, public_logo_small_dark_brand, public_favicon_brand, concept_brand_identity, ui_applogo_component [INFERRED 0.95]
- **Unit test suite** — tests_timeago_spec, tests_communityseedadapter_spec, tests_slugify_spec, concept_testing_rule [INFERRED 0.85]

## Communities (117 total, 37 thin omitted)

### Community 0 - "UI Components & Design System"
Cohesion: 0.06
Nodes (45): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Navigation Components (nav-item, folder-item, topbar) (+37 more)

### Community 1 - "Project Dependencies"
Cohesion: 0.05
Nodes (42): dependencies, driver.js, firebase, @lucide/vue, @tailwindcss/vite, vue, vue-router, vuefire (+34 more)

### Community 2 - "Dashboard Sidebar & Auth UI"
Cohesion: 0.05
Nodes (40): currentUser, isLoggedIn, { layout }, displayName, { user }, { filters }, route, router (+32 more)

### Community 3 - "Publish & Editor Actions"
Cohesion: 0.10
Nodes (32): PublishPromptInput, UpdatePublishedInput, usePublishPrompt(), { editor }, isOpen, EditorPublish type, DashboardContext, DashboardEditorContext (+24 more)

### Community 4 - "Auth & Marketing UI"
Cohesion: 0.07
Nodes (30): AUTH_PREVIEW_TAGLINES, useAuthPreview(), TypewriterOptions, useTypewriter(), CommunityHeroCard component, CommunityMainContent component, CommunityPromptCard component, CommunitySidebar component (+22 more)

### Community 5 - "Data Layer & Firebase"
Cohesion: 0.08
Nodes (24): createPrivatePromptFromSource(), useForkPrompt(), Firestore schema convention, Tech stack: Vue3+TS+Firebase+Tailwind, Testing rule: run npm run test:all after changes, auth, Firestore collection ref helpers, Firebase config & refs (+16 more)

### Community 6 - "Project Documentation"
Cohesion: 0.07
Nodes (32): Architecture, Conventions, Database, Firebase / Firestore, Project: MyPrompt, Stack, Tailwind CSS, VueFire (+24 more)

### Community 7 - "Auth Flows & Forms"
Cohesion: 0.09
Nodes (25): Button Component (.btn), Password Recovery Flow (3-step), Login User Flow, Password Recovery User Flow, Registration User Flow, Email Field, Forgot Password Link, Google Sign-In Button (+17 more)

### Community 8 - "Dashboard Filters & Tests"
Cohesion: 0.11
Nodes (24): useDashboardFilters spec, DashboardFilter, DashboardFiltersContext, allTags computed, useDashboardFilters composable, { activeFilter, activeFolderId, activeTag, setFolderFilter, setTagFilter, setFilter }, { allTags }, clear (+16 more)

### Community 9 - "Community Exploration"
Cohesion: 0.12
Nodes (16): CommunityContext, useCommunity composable, useCommunity(), CommunityKey, provideCommunity(), { categoriesWithCounts }, { categoryMeta }, code (+8 more)

### Community 10 - "Auth Composables & Tests"
Cohesion: 0.15
Nodes (15): useLoginForm spec, useRegisterForm spec, useAuth composable, mapAuthError function, isSafeRedirect(), pickStringQuery(), resolvePostAuthRoute(), useLoginForm composable (+7 more)

### Community 11 - "Community Topbar"
Cohesion: 0.15
Nodes (10): { featuredRoute }, initials, { isDark, toggleTheme }, isLoggedIn, isPromptDetail, layout, { navigation }, route (+2 more)

### Community 12 - "Community 12"
Cohesion: 0.22
Nodes (8): useAuth(), useLoginForm(), useUserProfile(), ref, useSettings(), ACCENT_COLORS, useTheme(), useTour()

### Community 13 - "Community 13"
Cohesion: 0.17
Nodes (11): code:ts (interface User {), code:ts (interface Folder {), code:ts (interface Prompt {), code:ts (type PublicPromptStatus = 'published' | 'draft'), code:block5 (match /publicPrompts/{slug} {), DB Schema Firestore, Firestore rules (configure in Firebase Console), folders/{folderId} (+3 more)

### Community 14 - "Community 14"
Cohesion: 0.26
Nodes (6): firstCard, titleInput, dismissTour(), loginAndSkipTour(), content, titleInput

### Community 15 - "Community 15"
Cohesion: 0.17
Nodes (11): ., code:sh (npm install), code:sh (npm run dev), code:sh (npm run build), Compile and Hot-Reload for Development, Customize configuration, Project Setup, Recommended Browser Setup (+3 more)

### Community 16 - "Community 16"
Cohesion: 0.18
Nodes (7): activeTag, { data }, { featuredRoute, trendingRoute, tagRoute }, isExploreActive, isPromptDetail, navItems, route

### Community 17 - "Community 17"
Cohesion: 0.29
Nodes (6): CommunityDataContext, CommunityLayoutContext, CommunityNavigationContext, PublicPromptWithId, usePublicPromptBySlug(), usePublicPrompts()

### Community 18 - "Community 18"
Cohesion: 0.29
Nodes (8): mergeWithSeedFallback(), findSeedPublicPrompt(), getSeedPublicPrompts(), isSeedOnlySlug(), SEED_TIMESTAMP, seedToForkSource(), seedToPublicPrompt(), sortPublicPrompts()

### Community 19 - "Community 19"
Cohesion: 0.20
Nodes (9): compilerOptions, noUncheckedIndexedAccess, paths, resolveJsonModule, tsBuildInfoFile, exclude, extends, include (+1 more)

### Community 20 - "Community 20"
Cohesion: 0.22
Nodes (7): app, auth, db, __dirname, firebaseConfig, root, SEED_PROMPTS

### Community 22 - "Community 22"
Cohesion: 0.39
Nodes (7): usePromptVariables spec, escapeRegExp(), extractVariables(), fillPromptTemplate(), removeVariableFromContent(), syncVariableValues(), result

### Community 24 - "Community 24"
Cohesion: 0.29
Nodes (5): categoryRestPrompts, categoryTopPrompts, description, emptyMessage, emptyTitle

### Community 25 - "Community 25"
Cohesion: 0.33
Nodes (5): provideSettings(), SettingsKey, useIsDesktop(), useMediaQuery(), useSidebarDrawer()

### Community 26 - "Community 26"
Cohesion: 0.48
Nodes (7): MyPrompt visual brand identity, MyPrompt favicon, MyPrompt full logo (light), MyPrompt full logo dark variant, MyPrompt small logo (light), MyPrompt small logo dark variant, AppLogo

### Community 27 - "Community 27"
Cohesion: 0.33
Nodes (6): usePasswordStrength spec, usePasswordStrength composable, password, { score }, { score, label }, { segmentColor }

### Community 28 - "Community 28"
Cohesion: 0.40
Nodes (5): findCategoryBySlug(), promptMatchesCategory(), cases, cat, slugs

### Community 29 - "Community 29"
Cohesion: 0.40
Nodes (4): SETTINGS_SECTION_LABELS, SettingsNavGroup, SettingsNavItem, SettingsSection

### Community 30 - "Community 30"
Cohesion: 0.60
Nodes (3): long, buildCandidateSlug(), slugify()

### Community 33 - "Community 33"
Cohesion: 0.50
Nodes (3): original, prompts, sorted

### Community 41 - "Community 41"
Cohesion: 0.67
Nodes (3): Playwright E2E config, test:all script (vitest + playwright), Vitest unit config

## Knowledge Gaps
- **267 isolated node(s):** `files`, `references`, `extends`, `include`, `exclude` (+262 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MyPrompt Design System` connect `UI Components & Design System` to `Dashboard Sidebar & Auth UI`, `Auth Flows & Forms`?**
  _High betweenness centrality (0.191) - this node is a cross-community bridge._
- **Why does `ref` connect `Community 12` to `Publish & Editor Actions`, `Auth & Marketing UI`, `Community 37`, `Dashboard Filters & Tests`, `Community Exploration`, `Auth Composables & Tests`, `Community 17`, `Community 20`, `Community 25`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Why does `Editor Variable Pills` connect `Publish & Editor Actions` to `UI Components & Design System`, `Dashboard Sidebar & Auth UI`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 23 inferred relationships involving `ref` (e.g. with `useSettingsNavigation.ts` and `useSettings()`) actually correct?**
  _`ref` has 23 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `useCommunity()` (e.g. with `ref` and `useCommunity composable`) actually correct?**
  _`useCommunity()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `files`, `references`, `extends` to the rest of the system?**
  _268 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Components & Design System` be split into smaller, more focused modules?**
  _Cohesion score 0.05656565656565657 - nodes in this community are weakly interconnected._