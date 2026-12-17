# Prospecting Ledger

**A private, extensible pipeline for turning prospect research into organized outreach.**

Prospecting Ledger helps independent professionals capture prospects, record source context, qualify commercial fit, track outreach, and export the resulting pipeline. It replaces disconnected notes and spreadsheets with an authenticated React application backed by a typed FastAPI service and PostgreSQL.

<table>
  <tr>
    <td width="50%" valign="top" align="center">
      <strong>Homepage</strong><br><br>
      <a href="./asset/prospecting-ledger-homepage.png">
        <img src="./asset/prospecting-ledger-homepage.png" alt="Prospecting Ledger homepage" width="100%">
      </a>
    </td>
    <td width="50%" valign="top" align="center">
      <strong>Workspace</strong><br><br>
      <a href="./asset/prospecting-ledger-workspace.png">
        <img src="./asset/prospecting-ledger-workspace.png" alt="Prospecting Ledger prospect workspace" width="100%">
      </a>
    </td>
  </tr>
</table>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#api">API</a> ·
  <a href="#running-locally">Running locally</a> ·
  <a href="#testing">Testing</a>
</p>

## Why it exists

Prospecting usually starts across several channels and ends in a spreadsheet that quickly loses research context. Prospecting Ledger keeps a lead’s platform, handle, background, audience, commercial evidence, website state, verification date, and outreach outcome together.

The product is designed for individual professionals rather than account-based enterprise teams. There is no organization or team administration in the current scope: the ledger is private to the signed-in user.

## Features

- Google sign-in through Firebase Authentication
- Automatic per-user prospect isolation
- Desktop table and responsive mobile card views
- Server-side search, filtering, ordering, and pagination
- Platform presets plus normalized custom platform identifiers
- Approached, responded, and got-gig pipeline states
- Dynamic custom fields:
  - Text
  - Number
  - Boolean
  - Date
  - Select
- Custom-field creation, editing, ordering, and deactivation
- CSV export with spreadsheet-formula-safe cell handling
- Dark and light themes
- Loading, empty, validation, success, and error states
- Public homepage with supplied Google prospect-research query templates

The homepage research tools assist with manual discovery only. The application does not scrape websites or search third-party platforms automatically.

## Architecture

```mermaid
flowchart LR
    Browser["React 19 SPA"] -->|"Google sign-in"| Firebase["Firebase Authentication"]
    Browser -->|"Bearer Firebase ID token"| API["FastAPI REST API"]
    API -->|"Verify Firebase token"| Firebase
    API -->|"SQLAlchemy session"| DB[("PostgreSQL / Neon")]

    subgraph Hosting
        Vercel["Vercel - planned UI hosting"]
        Render["Render - API hosting"]
    end

    Browser -. "Production deployment" .-> Vercel
    API -. "Production deployment" .-> Render
```

### Request flow

1. Firebase creates or returns the Google-authenticated user.
2. The React client retrieves a fresh Firebase ID token.
3. The API validates the token against the configured Firebase project.
4. FastAPI extracts the verified `sub` claim as the application user identity.
5. SQLAlchemy applies that identity to prospect and custom-field queries.
6. PostgreSQL enforces uniqueness and stores structured custom data in JSONB.

The user identity is a trust boundary, not a client-supplied query parameter. Every protected query is scoped to the verified user.

## Technical highlights

- **Identity verification:** FastAPI verifies Firebase ID tokens before protected routes execute.
- **Data isolation:** Prospects and custom-field definitions include a `user_id` and ownership queries verify that the record belongs to the requester.
- **Duplicate protection:** A PostgreSQL unique constraint prevents repeated platform and normalized handle combinations for the same user.
- **Typed API boundaries:** Pydantic models reject unknown fields and validate identifiers, lengths, numeric ranges, dates, website states, and custom values.
- **Extensible records:** JSONB custom values stay flexible while active field definitions provide server-side type and required-value validation.
- **Safe text handling:** Incoming handles are normalized; CSV export escapes cells that could otherwise become spreadsheet formulas.
- **Cloud-ready database connections:** SQLAlchemy pool pre-ping is enabled, PostgreSQL cloud URLs are normalized, and SSL is added when no SSL mode is supplied.
- **Controlled cross-origin access:** The backend uses explicit frontend origins plus the project’s Vercel wildcard origin pattern.

## Core data model

| Entity | Purpose |
|---|---|
| `Prospect` | Core lead information, platform identity, outreach statuses, verification context, and custom JSONB values |
| `CustomFieldDefinition` | Per-user dynamic field key, label, type, select options, required state, position, and active state |

Each prospect belongs to one Firebase user. Handles are stored in display form and in normalized form; platform and handle combinations are unique per user.

Supported custom-field types are `text`, `number`, `boolean`, `date`, and `select`. Custom fields are intentionally not server-side filterable in V1; core fields remain the filtering contract.

## Tech stack

### Frontend

- React 19
- Create React App / react-scripts
- Firebase Web SDK
- React Testing Library
- Responsive CSS

### Backend

- Python
- FastAPI
- Pydantic
- SQLAlchemy
- PostgreSQL with psycopg
- Google Auth verification

### Infrastructure

- Firebase Authentication
- Neon PostgreSQL
- Render API hosting
- Vercel frontend hosting destination

## API

FastAPI exposes interactive OpenAPI documentation in environments where it is available:

- Swagger UI: `http://localhost:8000/docs`
- OpenAPI JSON: `http://localhost:8000/openapi.json`
- Health: `GET /health`

Protected endpoints require:

```http
Authorization: Bearer <firebase-id-token>
```

| Area | Endpoints |
|---|---|
| Prospects | `GET /prospects`, `POST /prospects` |
| A prospect | `PATCH /prospects/{prospect_id}`, `DELETE /prospects/{prospect_id}` |
| Export | `GET /prospects/export.csv` |
| Custom fields | `GET /fields`, `POST /fields` |
| A custom field | `PATCH /fields/{field_id}`, `DELETE /fields/{field_id}` |

The prospect list accepts core-field filters, text search, and bounded pagination:

```text
GET /prospects?search=kenya&platform=instagram&approached=true&limit=50&offset=0
```

## Running locally

### Prerequisites

- Node.js and npm
- Python 3.10 or newer
- A PostgreSQL database
- A Firebase project with Google Authentication enabled

### 1. Configure Firebase and the frontend

Create `UI/.env.local` from `UI/.env.example`, then provide your project’s public Firebase web values:

```dotenv
REACT_APP_API_URL=http://localhost:8000
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_API_KEY=your-public-web-api-key
REACT_APP_FIREBASE_APP_ID=your-app-id
```

Firebase web API keys identify a configured Firebase web application; they are not service-account credentials.

Enable Google in **Firebase Console → Authentication → Sign-in method**, and add `http://localhost:3000` to authorized domains.

### 2. Configure and start the backend

PowerShell from the repository root:

```powershell
py -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
```

Create `backend/.env`:

```dotenv
DATABASE_URL=postgresql://user:password@host:5432/database
FIREBASE_PROJECT_ID=your-project-id
FRONTEND_ORIGINS=http://localhost:3000
```

Start the API:

```powershell
cd backend
python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
```

Verify readiness:

```powershell
curl http://localhost:8000/health
```

### 3. Start the frontend

Open another terminal:

```powershell
cd UI
npm install
npm start
```

The application is available at `http://localhost:3000`.

## Testing

The frontend test suite covers public and protected routing, Google configuration states, homepage copy behavior, sidebar responsiveness, custom-field editing, prospect form conversion, and prospect rendering.

```powershell
cd UI
npm test -- --watchAll=false
npm run build
```

Before treating a deployment as complete, verify:

- Google sign-in and sign-out
- Authenticated create/read/update/delete operations
- Per-user record isolation
- Core search and filtering
- Required custom-field validation
- Pagination and mobile grouping
- CSV download
- `/health`

## Deployment

The intended production topology is:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

For Vercel, deploy the `UI` directory as a Create React App project:

- Framework preset: Create React App
- Build command: `npm run build`
- Output directory: `build`
- Add the public `REACT_APP_*` environment variables

The included `UI/vercel.json` rewrites SPA routes to the application entry point.

For Render, set:

- `DATABASE_URL`
- `FIREBASE_PROJECT_ID`
- `FRONTEND_ORIGINS`

`FRONTEND_ORIGINS` must contain the exact deployed frontend origin. The backend also permits matching `https://prospecting-ledger-.*\.vercel\.app` origins.

## Security boundaries

- Protected API routes require a Firebase bearer token.
- API records are scoped with the verified Firebase subject claim.
- Client-provided user identifiers are never accepted as authorization data.
- Pydantic rejects unknown JSON fields on create/update payloads.
- CORS is restricted to configured origins and the Vercel deployment pattern.
- Production database connections use SSL where a valid connection string does not already specify an SSL mode.

## Repository layout

```text
.
├── README.md
├── asset/                  # Project preview and brand assets
├── backend/
│   ├── app.py              # FastAPI application, auth, models, routes
│   ├── requirements.txt    # Python dependencies
│   └── .gitignore
└── UI/
    ├── public/
    ├── src/
    │   ├── App.js
    │   ├── api.js
    │   ├── firebaseClient.js
    │   └── components/
    ├── package.json
    └── vercel.json
```

## Roadmap

- Multi-step follow-up reminders
- Lead import
- Additional reporting and pipeline analytics
- Team and organization workspaces
- Audit history
- Automated prospect verification

These are planned capabilities, not current functionality.
