# Architecture Decision Document: Website giới thiệu Team (PM, BA, FE, BE)

**Status:** Approved  
**Date:** 2026-11-30  
**Source SRS:** [team-website-srs.md](../product/team-website-srs.md)  
**Seed Data:** [team-seed-data.json](../product/team-seed-data.json)  
**Standard:** `open-sdlc-skills` (`/architect-design`)

---

## 1. Components & Language Choices

| Component | Path | Responsibility | Language / Stack | Rationale |
|---|---|---|---|---|
| **Backend API Service (BE)** | `BE/` | Validate query/path parameters, load & parse `docs/product/team-seed-data.json`, serve `GET /health`, `GET /api/members`, `GET /api/members/:id` | TypeScript + Express + Zod | Dedicated REST API service with strict boundary validation and independent deployability. |
| **Frontend Web App (FE)** | `FE/` | Hero/About, Team Members Grid, Role Filter (`All/PM/BA/FE/BE`), Member Detail Modal, Loading/Error/Retry states, Responsive layout; proxies `/api/*` to `BACKEND_URL` | TypeScript + Next.js (App Router) + React + Tailwind CSS | Sanctioned browser stack in `/architect-design`, decoupled from BE via HTTP contract. |

---

## 2. Typed Contracts

### 2.1. Domain Schema (`BE/src/schemas.ts`, `FE/src/lib/schemas.ts`)
- `Role`: `'PM' | 'BA' | 'FE' | 'BE'`
- `Member`: `id`, `fullName`, `role`, `avatarUrl`, `bio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks` (`email`, `linkedin?`, `github?`)
- `TeamInfo`: `name`, `slogan`, `description`

### 2.2. API Endpoints (`BE`)
- `GET /health` → `200 OK`: `{ status: 'ok' }`
- `GET /api/members?role=PM|BA|FE|BE`
  - `200 OK`: `{ team: TeamInfo, members: Member[] }`
  - `400 Bad Request`: `{ error: { code: 'INVALID_ROLE', message: string } }`
- `GET /api/members/:id`
  - `200 OK`: `{ member: Member }`
  - `404 Not Found`: `{ error: { code: 'MEMBER_NOT_FOUND', message: string } }`

---

## 3. Test Strategy (TDD)

- **BE Unit & Contract Tests (`BE/src/__tests__/`)**: `members.test.ts` + `api.test.ts` (live Express server HTTP contract tests).
- **FE Component & Integration Tests (`FE/src/components/__tests__/TeamShowcase.test.tsx`)**: covers FR-01, FR-02, FR-03, FR-04, FR-06, NFR-01.
- **Type Gate**: `npm run typecheck` (`tsc --noEmit` on both `BE` and `FE` with `strict: true`, `noUncheckedIndexedAccess: true`).
