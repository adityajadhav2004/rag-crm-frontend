# CRM RAG Assistant Frontend

This is a premium, secure, multi-tenant CRM RAG Assistant built with Vue 3, Pinia, Element Plus, and Vite.

## Features
- **Secure Authentication & Routing:** Guards protect routes based on user roles and permissions.
- **RAG Chat Interface:** Streaming support, citation chips, confidence badges, and inline safe/guardrail responses.
- **Search Explorer:** Authorized search across CRM documents with filters and relevance scores.
- **Knowledge Base:** Document management, versioning, access control, and status tracking.
- **Admin Dashboards:** Role management, audit logs, and performance metrics.

## Setup

1. **Install Dependencies:**
   ```bash
   yarn install
   ```

2. **Run Development Server:**
   ```bash
   yarn dev
   ```

3. **Build for Production:**
   ```bash
   yarn build
   ```

4. **Run E2E Tests:**
   ```bash
   yarn playwright test
   ```

## Environment Variables
Create a `.env` file with the following variables:
```
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

## API Integration Notes
The frontend expects REST APIs under `/api/v1`.
Authentication tokens should be managed via HTTP-only cookies if possible, or short-lived tokens in memory for high security.
For streaming chat, the backend should expose an SSE endpoint at `/api/v1/chat/stream`.

## Design System
- Built heavily on Element Plus with custom design tokens in `src/styles/tokens.scss`.
- Fully responsive across desktop, tablet, and mobile.
- Enforces light mode, compact padding, and a professional, data-centric interface.
