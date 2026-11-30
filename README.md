# Website giới thiệu Team (PM, BA, FE, BE) — MVP

Dự án được tổ chức theo mô hình tách biệt **FE** và **BE**:

- **`BE/`** — Backend REST API (Node.js + Express + TypeScript + Zod + Vitest) chạy mặc định tại `http://localhost:4000`
- **`FE/`** — Frontend Web App (Next.js App Router + React 19 + TypeScript + Tailwind CSS v4 + Vitest) chạy mặc định tại `http://localhost:3000`, proxy `/api/*` tới `BACKEND_URL` (`http://localhost:4000`)

---

## Tài liệu dự án

- **SRS:** [docs/product/team-website-srs.md](docs/product/team-website-srs.md)
- **Architecture:** [docs/architecture/team-website.md](docs/architecture/team-website.md)
- **Seed Data:** [docs/product/team-seed-data.json](docs/product/team-seed-data.json)
- **E2E / QA Report:** [e2e/E2E-REPORT.md](e2e/E2E-REPORT.md)
- **GitHub Project:** https://github.com/users/khoatrandayyy/projects/2/views/1

---

## API Endpoints (`BE`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check (`{ status: "ok" }`) |
| `GET` | `/api/members` | Lấy thông tin team và danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`). Hỗ trợ `?role=PM\|BA\|FE\|BE`. |
| `GET` | `/api/members/:id` | Lấy hồ sơ chi tiết thành viên theo `id` (`200`), trả `404` nếu không tồn tại. |

---

## Chạy & Kiểm thử cục bộ

```bash
npm install
npm run typecheck
npm test
npm run build
```

Chạy đồng thời BE & FE trong 2 terminal:

```bash
# Terminal 1 (BE - port 4000)
npm run dev:be

# Terminal 2 (FE - port 3000)
npm run dev:fe
```

Hoặc chạy bằng Docker Compose:

```bash
docker compose up --build
```
