# Graph Report - .  (2026-05-25)

## Corpus Check
- Corpus is ~12,123 words - fits in a single context window. You may not need a graph.

## Summary
- 84 nodes · 100 edges · 12 communities (9 shown, 3 thin omitted)
- Extraction: 78% EXTRACTED · 22% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Design System Components|Design System Components]]
- [[_COMMUNITY_Login & Auth Flow|Login & Auth Flow]]
- [[_COMMUNITY_Prompt Editor & Entities|Prompt Editor & Entities]]
- [[_COMMUNITY_User & Account Settings|User & Account Settings]]
- [[_COMMUNITY_Navigation & Organization|Navigation & Organization]]
- [[_COMMUNITY_Registration Form|Registration Form]]
- [[_COMMUNITY_Dashboard & Notifications|Dashboard & Notifications]]
- [[_COMMUNITY_Auth Pages & User Flows|Auth Pages & User Flows]]
- [[_COMMUNITY_Appearance & Theme|Appearance & Theme]]
- [[_COMMUNITY_Cross-Page Navigation|Cross-Page Navigation]]
- [[_COMMUNITY_Cross-Page Navigation|Cross-Page Navigation]]
- [[_COMMUNITY_Cross-Page Navigation|Cross-Page Navigation]]

## God Nodes (most connected - your core abstractions)
1. `MyPrompt Design System` - 22 edges
2. `Registration Form` - 9 edges
3. `Settings Page` - 9 edges
4. `Login Form` - 8 edges
5. `Dashboard Page` - 8 edges
6. `Prompt Editor Panel` - 7 edges
7. `Dashboard Sidebar` - 6 edges
8. `Login Page` - 4 edges
9. `Appearance Settings Section` - 4 edges
10. `Button Component (.btn)` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Login Form` --semantically_similar_to--> `Registration Form`  [INFERRED] [semantically similar]
  raw/login.html → raw/register.html
- `Theme Toggle Button (Login)` --semantically_similar_to--> `Theme Dark/Light Toggle Switch`  [INFERRED] [semantically similar]
  raw/login.html → raw/settings.html
- `Dashboard Page` --implements--> `Desktop Dashboard Surface Spec`  [INFERRED]
  raw/dashboard.html → raw/myprompt-design-system.html
- `Navigation Components (nav-item, folder-item, topbar)` --implements--> `Dashboard Sidebar`  [INFERRED]
  raw/myprompt-design-system.html → raw/dashboard.html
- `Button Component (.btn)` --implements--> `New Prompt Button`  [INFERRED]
  raw/myprompt-design-system.html → raw/dashboard.html

## Hyperedges (group relationships)
- **Authentication Flow (Login + Register + Password Recovery)** — raw_login_page, raw_register_page, ds_password_recovery_flow [EXTRACTED 1.00]
- **Prompt Entity UI Surfaces (Card + Editor + List)** — entity_prompt, raw_dashboard_promptcard, raw_dashboard_editor, raw_dashboard_promptlist [EXTRACTED 1.00]
- **Template Variable System (Entity + Pill + Editor Body)** — entity_template_variable, ds_var_pill_component, raw_dashboard_editorbody [INFERRED 0.95]

## Communities (12 total, 3 thin omitted)

### Community 0 - "Design System Components"
Cohesion: 0.15
Nodes (16): Avatar Component (.avatar), Color Tokens (CSS Custom Properties), MyPrompt Design System, Empty State Component (.empty-state), In-Context Injection Widget, Input Component (.input), Modal / Dialog Component (.modal), Profile Card Component (.profile-card) (+8 more)

### Community 1 - "Login & Auth Flow"
Cohesion: 0.18
Nodes (11): Button Component (.btn), Password Recovery Flow (3-step), Email Field, Forgot Password Link, Google Sign-In Button, Login Button (Primary), Login Form, Password Field (+3 more)

### Community 2 - "Prompt Editor & Entities"
Cohesion: 0.20
Nodes (10): Prompt Card Component (.prompt-card), Prompt Entity, Template Variable Entity ({{name}}), Prompt Editor Panel, Editor Action Buttons (Copy/Save/Duplicate/Delete), Editor Body Textarea, Editor Title Input, Editor Variable Pills (+2 more)

### Community 3 - "User & Account Settings"
Cohesion: 0.24
Nodes (10): User Entity, Sidebar Footer (User Info), API Key Management, Avatar Block (Profile), Danger Zone Section, Integrations Settings Section, Notifications Settings Section, Settings Page (+2 more)

### Community 4 - "Navigation & Organization"
Cohesion: 0.25
Nodes (8): Navigation Components (nav-item, folder-item, topbar), Folder Entity, Tag Entity, Editor Tags Section, Folder Navigation Tree, Dashboard Sidebar, Sidebar Search Input, Tag Navigation

### Community 5 - "Registration Form"
Cohesion: 0.25
Nodes (8): Confirm Password Field, Email Field (Register), Google Sign-Up Button, Full Name Field, Password Field (Register), Password Strength Indicator, Registration Form, Terms of Service and Privacy Policy Text

### Community 6 - "Dashboard & Notifications"
Cohesion: 0.29
Nodes (7): Snackbar / Toast Component (.snackbar), Desktop Dashboard Surface Spec, Prompt Management Flow (create/edit/copy/delete), New Prompt Button, Dashboard Page, Toast Notification (Dashboard), Dashboard Topbar

### Community 7 - "Auth Pages & User Flows"
Cohesion: 0.40
Nodes (6): Login User Flow, Password Recovery User Flow, Registration User Flow, Login Page, Theme Toggle Button (Login), Register Page

### Community 8 - "Appearance & Theme"
Cohesion: 0.40
Nodes (5): Toggle Switch Component (.switch), Accent Color Picker, Appearance Settings Section, Font Size Select, Theme Dark/Light Toggle Switch

## Knowledge Gaps
- **36 isolated node(s):** `Email Field`, `Password Field`, `Remember Me Checkbox`, `Google Sign-In Button`, `Loading Spinner` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MyPrompt Design System` connect `Design System Components` to `Login & Auth Flow`, `Prompt Editor & Entities`, `Navigation & Organization`, `Dashboard & Notifications`, `Appearance & Theme`?**
  _High betweenness centrality (0.503) - this node is a cross-community bridge._
- **Why does `Dashboard Page` connect `Dashboard & Notifications` to `Prompt Editor & Entities`, `User & Account Settings`, `Navigation & Organization`?**
  _High betweenness centrality (0.255) - this node is a cross-community bridge._
- **Why does `Button Component (.btn)` connect `Login & Auth Flow` to `Design System Components`, `Dashboard & Notifications`?**
  _High betweenness centrality (0.241) - this node is a cross-community bridge._
- **What connects `Email Field`, `Password Field`, `Remember Me Checkbox` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._