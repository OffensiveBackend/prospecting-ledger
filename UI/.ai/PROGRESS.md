# Prospecting Ledger UI Progress

## Current state

- The Create React App frontend is implemented as a responsive, authenticated prospect-management application.
- A public marketing homepage now lives at `/`; `/sign-in` hosts unified Google authentication and `/app` remains the protected ledger.
- The homepage presents an illustrative ledger preview, a four-step workflow, and multiple prospect research channels. Google advanced search operators are described as one manual research method; the product does not search or scrape websites.
- The Google research section includes five supplied Kenyan Instagram/name searches in selectable query panels with accessible copy-to-clipboard controls and visible copy/error feedback.
- Firebase Google authentication is configured locally with public frontend values from `UI/.env.local`; the file is ignored by Git and must not be committed.
- The API client targets `https://prospecting-ledger-api.onrender.com` through `REACT_APP_API_URL`.
- The UI uses the established editorial-luxury design system: warm ivory, ink, stone, olive, Cormorant Garamond, Inter, restrained borders, deliberate spacing, and responsive composition.
- The authentication screen uses a centered card and one unified Google action. Firebase creates a first-time account automatically and signs returning users back in through the same flow.
- The authenticated application includes:
  - A responsive sidebar on desktop and a sidebar drawer on mobile.
  - A desktop prospect table and mobile prospect cards grouped by platform or occupation.
  - Core-field search/filter controls and pagination.
  - A one-at-a-time add/edit prospect form.
  - Platform presets plus custom platform identifiers.
  - Dynamic custom fields for text, number, boolean, date, and select values.
  - Independent approached, responded, and got-gig controls.
  - Prospect deletion confirmation and CSV export.
  - Custom-field creation, editing, and deactivation.
  - Dark/light theme switching.
  - Loading, empty, error, success, and authentication states.
- The UI follows the agreed architecture: core fields are filterable, custom-field values are not filterable in V1, and mobile grouping applies only to the currently loaded page.
- A local development server has rendered successfully at `http://localhost:3000`.
- The production build and the existing React test pass.

## Modified frontend files

- `UI/src/App.js` — application screens, auth gating, state, API coordination, filters, pagination, and workflow actions.
- `UI/src/App.css` — responsive application styling, public homepage, query panels, and authentication presentation.
- `UI/src/components/LandingPage.js` — public homepage copy, product preview, workflow, and copyable prospect research searches.
- `UI/src/components/SignInPage.js` — Google authentication page, linked from the public homepage.
- `UI/src/components/BrandMark.js` — shared rendering of the supplied logo asset.
- `UI/vercel.json` — SPA fallback for direct visits to `/sign-in` and `/app`.
- `UI/src/index.css` — global typography, theme foundation, focus, and selection styles.
- `UI/src/api.js` — authenticated FastAPI client, error handling, CRUD, filters, field management, and CSV download.
- `UI/src/firebaseClient.js` — Firebase initialization, Google sign-in, sign-out, and auth-state observation.
- `UI/src/icons.js` — reusable inline SVG icon component.
- `UI/src/components/Sidebar.js` — desktop sidebar and mobile drawer.
- `UI/src/components/ProspectForm.js` — add/edit form with dynamic custom fields.
- `UI/src/components/ProspectViews.js` — desktop table and mobile grouped cards.
- `UI/src/components/CustomFields.js` — custom-field management UI.
- `UI/src/App.test.js` — homepage, sign-in route, clipboard, and existing feature regression tests.
- `UI/package.json` and `UI/package-lock.json` — exact frontend dependency versions and lock state.
- `UI/public/index.html` — application metadata and title.
- `UI/requirements.txt` — exact frontend dependency names and versions for project documentation; npm remains the actual installation mechanism.
- `UI/.env.example` — public frontend environment variable template.
- `UI/.gitignore` — ignores local environment files and generated frontend artifacts.
- `UI/design/` — supplied design constitution, palette, typography, and authentication reference.

## Known validation items

- A complete Google sign-in needs a successful user authorization test; the app currently reports `auth/popup-closed-by-user` if the popup is closed.
- The browser's local development WebSocket errors occur only when the development server is stopped; they are not production API errors.
- The frontend dependency audit reports transitive vulnerabilities from the Create React App toolchain. A forced `npm audit fix --force` would introduce potentially breaking upgrades and was not applied.
- The UI has not yet been deployed to Vercel.
- Render's `FRONTEND_ORIGINS` still needs the eventual Vercel origin before production browser requests are allowed.

## Exact next step

1. Keep the UI development server running:

   ```powershell
   cd C:\Emmanuel_Heroe\freelance-launch\prospecting_ledger\UI
   npm start
   ```

2. Open `http://localhost:3000`, click **Continue with Google**, complete the Google account flow, and confirm the authenticated dashboard opens.

3. In the dashboard, verify:
   - `/prospects` loads successfully from the deployed Render API.
   - `/fields` loads successfully.
   - One prospect can be created and retrieved.
   - Status updates, filtering, mobile grouping, and CSV export work.

4. Once the full flow passes, deploy the `UI` directory to Vercel with:
   - Framework preset: Create React App
   - Root directory: `UI`
   - Build command: `npm run build`
   - Output directory: `build`

5. Add the same public `REACT_APP_*` values to Vercel environment variables, then update Render's `FRONTEND_ORIGINS` to the exact Vercel URL and redeploy the backend if needed.