# Architecture Decision Document: Website giới thiệu Team (PM, BA, FE, BE)

**Status:** Approved  
**Date:** 2026-11-30  
**Source SRS:** [team-website-srs.md](../product/team-website-srs.md)  
**Seed Data:** [team-seed-data.json](../product/team-seed-data.json)  
**Standard:** `open-sdlc-skills` (`/architect-design`)

---

## 1. Components & Language Choices

| Component | Responsibility | Language / Stack | Rationale |
|---|---|---|---|
| **Web Frontend** (`src/app`, `src/components`) | Hero/About, Team Members Grid, Role Filter (`All/PM/BA/FE/BE`), Member Detail Modal, Loading/Error/Retry states, Responsive layout | TypeScript + Next.js (App Router) + React + Tailwind CSS | Sanctioned browser stack in `/architect-design`; shares strict types & Zod schemas directly with BFF API routes. |
| **Backend BFF API** (`src/app/api/members/**`, `src/lib/members.ts`) | Validate query/path parameters, load & parse `docs/product/team-seed-data.json`, serve `GET /api/members` and `GET /api/members/:id` | TypeScript + Next.js Route Handlers + Zod | IO-bound BFF sharing domain contracts with the frontend; single build & typecheck lane (`tsc --noEmit`). |
| **Domain Contracts** (`src/lib/schemas.ts`) | Single source of truth for `TeamSchema`, `MemberSchema`, `RoleSchema`, `ApiErrorSchema` | TypeScript + Zod | Guarantees runtime parsing at every boundary (seed JSON load, API query params, API responses on FE). |

---

## 2. Typed Contracts

### 2.1. Domain Schema (`src/lib/schemas.ts`)
- `Role`: `'PM' | 'BA' | 'FE' | 'BE'`
- `Member`:
  - `id: string`
  - `fullName: string`
  - `role: Role`
  - `avatarUrl: string`
  - `bio: string`
  - `skills: string[]`
  - `experience: string`
  - `featuredProjects: string[]`
  - `contactLinks: { email: string; linkedin?: string; github?: string }`
- `TeamInfo`: `{ name: string; slogan: string; description: string }`

### 2.2. API Endpoints
- `GET /api/members?role=PM|BA|FE|BE`
  - `200 OK`: `{ team: TeamInfo, members: Member[] }`
  - `400 Bad Request`: `{ error: { code: 'INVALID_ROLE', message: string } }` when `role` is not one of `PM | BA | FE | BE`.
- `GET /api/members/:id`
  - `200 OK`: `{ member: Member }`
  - `404 Not Found`: `{ error: { code: 'MEMBER_NOT_FOUND', message: string } }`

---

## 3. Data Flow & Failure Paths

1. Initial page load renders Hero/About immediately and fetches `GET /api/members` on the client (or via interactive filter `GET /api/members?role=...`), displaying non-layout-shifting skeleton cards while loading.
2. On network/HTTP error or empty response, the UI renders an accessible error/empty state with a **Retry** button without crashing.
3. Clicking a member card or **Xem chi tiết** fetches `GET /api/members/:id` (with loading/error handling inside the detail modal) and displays `experience`, `featuredProjects[]`, and `contactLinks` (`mailto:`, LinkedIn, GitHub).
4. Avatar images include `onError` fallback to an initials badge so broken external URLs never break the layout.

---

## 4. Test Strategy (TDD)

- **Unit & Contract Tests (`Vitest`)**:
  - `src/lib/__tests__/members.test.ts`: validates `team-seed-data.json` against `TeamDatasetSchema`, role filtering (`All`, `PM`, `BA`, `FE`, `BE`), invalid role handling, and `getMemberById` found/not-found cases.
  - `src/app/api/members/__tests__/route.test.ts`: tests `GET /api/members` (all & `?role=...` & invalid role `400`) and `GET /api/members/[id]` (`200` & `404`).
- **Component & Integration UI Tests (`Vitest + @testing-library/react`)**:
  - `src/components/__tests__/TeamShowcase.test.tsx`: covers FR-01 (Hero + CTA), FR-02 (4 role cards), FR-03 (Member Detail Modal open/close + contact links), FR-04 (Role filter All/PM/BA/FE/BE), FR-06 (Loading skeleton, API error + Retry), and NFR-01 (Avatar fallback on error).
- **Type Gate**: `npm run typecheck` (`tsc --noEmit` with `strict: true` and `noUncheckedIndexedAccess: true`).
- **E2E Verification**: Live browser / HTTP verification on running Next.js server across Desktop (`1280px`) and Mobile (`375px`), documented in `e2e/E2E-REPORT.md`.
