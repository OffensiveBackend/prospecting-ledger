# Prospecting Ledger Frontend

This directory contains the React 19 frontend for Prospecting Ledger.

For architecture, environment setup, API integration, testing, and deployment, see the [project README](../README.md).

## Local development

```powershell
cd UI
npm install
npm start
```

Create `UI/.env.local` using `UI/.env.example` and point `REACT_APP_API_URL` at the FastAPI backend.

## Verification

```powershell
npm test -- --watchAll=false
npm run build
```
