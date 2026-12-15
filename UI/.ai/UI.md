# Prospecting Ledger — Final UI Design

## Product purpose

Prospecting Ledger is a private, authenticated workspace for freelance lead research and outreach tracking. It helps a user capture prospects, organize them by platform and core attributes, manage independent outreach states, add user-defined data, review a paginated ledger, and export the complete record.

## Visual system

- Use the editorial-luxury design constitution as the governing standard: deliberate hierarchy, generous whitespace, restrained composition, and no decorative elements without purpose.
- Palette: warm ivory `#F5F1E8` as the canvas; ink `#151513` for text and high-contrast actions; stone `#B8B0A1` for borders, muted metadata, and secondary surfaces; olive `#64745B` for focused emphasis and primary actions.
- Typography: Cormorant Garamond for page titles and major headings; Inter for navigation, body copy, labels, controls, tables, and technical details.
- Use a consistent four-pixel spacing scale, thin borders, limited radii, restrained transitions, clear contrast, and intentional asymmetry rather than repetitive card decoration.
- Use the original `asset/prospecting_ledger_logo.png` unchanged in the React app. Copy it into `UI/src/assets/` so it can be bundled by Create React App; do not substitute a recreated vector mark.
- Dark mode inverts the surface/text roles while preserving the same palette hierarchy and contrast; light mode is the default.

## Responsive layout and navigation

- Desktop uses a persistent application shell with a collapsible sidebar. Collapse retains recognizable icons and accessible labels/tooltips; expansion shows text navigation and user controls.
- Mobile uses a compact header and a full-screen navigation overlay. The overlay includes a visible close control, traps focus while open, restores focus on close, prevents page scroll, and supports keyboard navigation.
- Build mobile-first and progressively enhance for tablet/desktop. Avoid horizontal page scrolling at 320, 375, 430, 768, 1024, and 1440px widths.
- Main content uses a bounded, centered workspace with ample gutters and readable content widths.

## Authentication and Firebase

- Gate all application screens behind Firebase Authentication.
- Provide a clear Google sign-in entry and signed-out state; show loading, error, and retry states without exposing credentials.
- Initialize Firebase from public frontend configuration supplied through environment variables; never place service-account keys or secrets in the UI.
- Obtain the Firebase ID token for every protected API request and send it as `Authorization: Bearer <token>`.
- Handle expired/invalid tokens by refreshing or returning the user to sign-in, and render 401/403 states clearly.
- Keep user data scoped to the authenticated Firebase user; do not expose another user's records.

## Primary screens

### Entry screen

- A focused “Add prospect” workflow with required platform and handle, then optional core fields: name, follower count, occupation, niche, Kenya evidence, commercial evidence, website status, recent activity, and verification date.
- Platform selection offers common presets and allows a custom platform name; normalize it to a short lowercase identifier as the API requires.
- Render active dynamic custom fields according to their definition and position. Support text, number, boolean, date, and select inputs, including required-field validation and useful inline errors.
- Present status flags independently: approached, responded, and got gig. They must not be modeled as mutually exclusive stages.
- Provide save/cancel actions, duplicate-conflict feedback, and a clear success state that can lead to the prospect list.

### Prospects screen

- Show a searchable, paginated ledger with a compact toolbar and a deliberate hierarchy.
- Desktop uses a dense, accessible table with stable columns, visible row actions, sorting-safe labels, and keyboard-operable edit/delete controls.
- Mobile uses grouped cards rather than a horizontally scrolling table. The cards show identity, platform/handle, key evidence, website status, independent status flags, and custom-field values; row actions remain reachable.
- Mobile grouping applies only to the currently loaded page. It does not imply that records from other pages are aggregated or that pagination is replaced by an all-records view.
- Provide pagination controls with current range, total count, previous/next actions, and a reasonable page size.
- Include CSV export as a secondary action, with loading/error feedback.

## Filters and fields

- Filters are limited to core fields: platform, occupation, niche, website status, approached, responded, got gig, and free-text search.
- Keep each status flag independently selectable; allow clear/reset behavior and communicate active filters.
- Custom-field values are not filterable in V1. Dynamic fields remain visible in entry/edit forms and prospect details/cards/table expansion as appropriate.
- Custom-field definitions are managed per user and support label, type, select options, required state, active state, and position.
- Do not expose inactive definitions in normal entry/edit flows; preserve existing values safely when definitions change or deactivate.

## Preferences and data density

- Provide a theme switcher for dark/light modes, persist the choice locally, and respect the initial system preference only when no choice exists.
- Provide compact/comfortable density settings. Density changes row/card spacing and table row height without reducing text to unreadable sizes.
- Keep the main workspace independently scrollable while the sidebar and desktop toolbar remain stable where useful.
- On mobile, use natural page scrolling; avoid nested scroll regions unless required by a modal or table-like detail view.
- Preserve scroll position during local updates where practical and return focus predictably after dialogs, edits, or deletes.

## Component and page structure

- Organize the UI around reusable primitives and feature components: `AppShell`, `Sidebar`, `MobileNavOverlay`, `ThemeSwitcher`, `DensitySwitcher`, `AuthGate`, `SignIn`, `ProspectEntryPage`, `ProspectsPage`, `ProspectForm`, `ProspectTable`, `ProspectCards`, `FilterBar`, `StatusFlags`, `DynamicField`, `Pagination`, `ConfirmDialog`, `Toast`, and shared buttons, inputs, selects, labels, empty/error/loading states.
- Keep API/auth concerns in dedicated services/hooks; components receive typed view models and explicit callbacks.
- Use semantic landmarks and page headings; forms and controls use associated labels, descriptions, and error announcements.
- Separate layout, feature, and presentational styles with design tokens for color, typography, spacing, radii, motion, and breakpoints.

## API integration

- Use the existing FastAPI contract:
  - `GET /prospects` for paginated filtering and search (`limit`, `offset`, core filters).
  - `POST /prospects` for creation.
  - `PATCH /prospects/{prospect_id}` for updates.
  - `DELETE /prospects/{prospect_id}` for deletion.
  - `GET /prospects/export.csv` for export.
  - `GET /fields` and `POST /fields` for definitions.
  - `PATCH /fields/{field_id}` and `DELETE /fields/{field_id}` for definition updates/deactivation.
- Send JSON with `Content-Type: application/json`; validate API errors and preserve server-provided field messages.
- Use the API’s `items`, `total`, `limit`, and `offset` response shape for pagination.
- Reflect backend constraints: platform identifiers are normalized; handles are trimmed and de-duplicated per user/platform; custom values are validated against active definitions; required custom fields must be supplied.
- Treat all writes as optimistic only when rollback is safe; otherwise show pending state and reconcile after success.

## Accessibility

- Target WCAG 2.2 AA: sufficient contrast, visible focus, 44px minimum touch targets on mobile, keyboard-operable controls, logical tab order, and no interaction conveyed by color alone.
- Use semantic HTML, ARIA only where native semantics are insufficient, descriptive labels, live regions for async outcomes, and accessible dialog/menu behavior.
- Ensure theme and density controls have accessible names and state; status flags are labeled controls rather than decorative badges.
- Respect `prefers-reduced-motion`; never rely on animation to communicate state.
- Verify at representative desktop/mobile widths, with keyboard-only navigation and screen-reader-friendly names and announcements.

## Implementation sequence

1. Establish design tokens, typography, global styles, theme, and responsive breakpoints.
2. Build reusable primitives and accessible loading/error/empty states.
3. Add Firebase initialization, sign-in/sign-out, auth state, token attachment, and route guarding.
4. Create the application shell, collapsible desktop sidebar, mobile full-screen overlay, and preference controls.
5. Implement API service hooks and typed request/response handling.
6. Build dynamic custom-field definitions and the entry/edit prospect form.
7. Build the prospects query, core-field filters, pagination, desktop table, and mobile grouped cards.
8. Add independent status updates, deletion confirmation, CSV export, and user feedback.
9. Validate responsive behavior, accessibility, API error handling, theme/density persistence, and dark/light contrast.
10. Run the production build and focused tests, then inspect the rendered result at representative viewport widths.
