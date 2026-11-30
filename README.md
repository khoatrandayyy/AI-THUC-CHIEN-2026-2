# Website giới thiệu Team (PM, BA, FE, BE) — MVP

Website giới thiệu thông tin tổng quan của đội ngũ (**PM, BA, FE, BE**) và hồ sơ chi tiết từng thành viên với dữ liệu động từ Backend API.

- **SRS:** [docs/product/team-website-srs.md](docs/product/team-website-srs.md)
- **Architecture:** [docs/architecture/team-website.md](docs/architecture/team-website.md)
- **Seed Data:** [docs/product/team-seed-data.json](docs/product/team-seed-data.json)
- **GitHub Project:** https://github.com/users/khoatrandayyy/projects/2/views/1

---

## Tech Stack

- **Framework:** Next.js (App Router) + React 19 + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4
- **Validation & Contracts:** Zod
- **Testing:** Vitest + React Testing Library

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/members` | Lấy thông tin team và danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`). Hỗ trợ `?role=PM\|BA\|FE\|BE`. |
| `GET` | `/api/members/:id` | Lấy hồ sơ chi tiết thành viên theo `id` (`200`), trả `404` nếu không tồn tại. |

---

## Local Development & Verification

```bash
npm install
npm run typecheck
npm test
npm run build
npm run dev
```

Mở `http://localhost:3000` để xem website.
