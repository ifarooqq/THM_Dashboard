# Platform 2 (Web Dashboard) - Phase 1 Implementation Plan

**Target Grade:** B+
**Goal:** Establish the React SPA foundation, authentication, API client integration with Platform 4, and the primary project/room listing interfaces.

## 1. API Integration Layer
- Create `src/api/client.ts`.
- Implement `apiFetch<T>` wrapper around native `fetch`.
- Features required:
  - Envelope handling `{ ok, request_id, data, meta, error }`.
  - Automatic injection of `X-CSRF-Token` on POST/PUT/PATCH/DELETE mutations.
  - Organization scoping using `X-Organization-UUID` header.
  - Global error interception mapping to specific actions (401 -> Logout, 403 -> Forbidden view, etc).
  - TanStack Query hooks setup in `src/api/hooks/`.

## 2. Authentication & Session Management
- **Routes**: `/login` and protected `/dashboard/*`
- **CSRF Bootstrap**: Call `GET /api/v1/auth/csrf` prior to the login POST.
- **Login**: `POST /api/v1/auth/login` and secure session cookie storage.
- **Session State**: Load `/api/v1/auth/me` into Zustand store (`user`, `activeOrganization`, `permissions`).
- **Authorization**: Create a `<ProtectedRoute>` wrapper that redirects unauthenticated users and a `<PermissionGate>` wrapper to conditionally render UI based on P4 permission arrays.

## 3. Project Tracking Foundation
- **Project List (`/dashboard/projects`)**:
  - Fetch via `GET /api/v1/projects`.
  - UI: Navy sidebar, white cards (Light Operational Mode). Display property, status, room count, and budget.
  - Filtering by status and sorting.
- **Project Detail (`/dashboard/projects/:uuid`)**:
  - Header with inline-editable metadata (name, status) via `PATCH /api/v1/projects/:uuid`.
  - Budget summary bar (total vs remaining).
- **Room List (`/dashboard/projects/:uuid/rooms`)**:
  - Fetch via `GET /api/v1/projects/:uuid/rooms`.
  - Group by room type/floor.
  - Show room thumbnails (via `GET /api/v1/files/:uuid/download`).

## 4. Sync Integration & Device Registration
- **Device Registration**:
  - On auth success, `POST /api/v1/devices/register` to get `device_uuid`. Save to `sessionStorage`.
- **Background Sync Poller**:
  - Implement a `useSyncPoller` hook running every 15s when a project is open, 60s otherwise.
  - `GET /api/v1/sync/changes?since_id={cursor}`.
  - Merge changes into the TanStack Query cache.
  - Post updated cursor via `PATCH /api/v1/devices/:uuid/cursor`.

## 5. UI/UX Design System
- Configure `tailwind.config` equivalent (or base CSS in Vite using Tailwind v4) to include:
  - Operational Light tokens: `--color-light-bg: #F7F8FA`, `--color-light-sidebar: #111B30`.
  - Fonts: Inter for UI/forms, JetBrains Mono for metrics.
- Build reusable UI components: `<Card>`, `<Button>`, `<Sidebar>`, `<Table>`, `<Badge>`.
