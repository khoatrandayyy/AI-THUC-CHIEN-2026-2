# SRS: Website giới thiệu Team (PM, BA, FE, BE)

**Ngày lập:** 2026-11-30  
**Trạng thái:** reviewed  
**Chủ sở hữu:** Stakeholder / PM / BA  
**Nguồn phân tích:** [user-story-team-website.md](../../user-story-team-website.md)  
**Chuẩn quy trình:** `open-sdlc-skills` (`/product-define`, `/pm-sprint-delivery`, `_shared/labels.md`, `_shared/estimates.md`)  
**GitHub Project:** https://github.com/users/khoatrandayyy/projects/2  

---

## 1. Mục tiêu sản phẩm & Bài toán (Problem & Goal)

- **Người dùng mục tiêu (Target user):** Đối tác, khách hàng tiềm năng, nhà tuyển dụng.
- **Bài toán:** Khách truy cập cần nắm nhanh năng lực, vai trò của đội ngũ (4 thành viên cốt lõi: PM, BA, FE, BE) và có kênh liên hệ hợp tác thuận tiện ngay trên website, thay vì phải hỏi thông tin rời rạc hoặc xem tài liệu tĩnh khó cập nhật.
- **Mục tiêu sản phẩm:** Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết từng thành viên với dữ liệu quản lý động qua Backend API, giao diện chuyên nghiệp, tải nhanh và tương thích cả Desktop lẫn Mobile.

---

## 2. Chỉ số thành công (Success Metrics)

| Metric | Baseline | Target |
|---|---|---|
| Tỷ lệ hiển thị đầy đủ 4 hồ sơ thành viên (PM, BA, FE, BE) | 0% (chưa có website) | 100% dữ liệu động từ API |
| Thời gian tải trang (First Contentful Paint trên Desktop/Mobile) | N/A | < 2.0 giây |
| Tương thích đa thiết bị (Desktop 2–4 cột, Mobile 1 cột) | N/A | 0 lỗi vỡ layout ở 375px & 1280px+ |
| Khả năng lọc vai trò & xem chi tiết hồ sơ | N/A | 100% AC1–AC5 đạt Pass trong QA |

---

## 3. Phạm vi MVP & Phân tích Yêu cầu (Functional & Non-Functional Requirements)

### 3.1. Yêu cầu chức năng (Functional Requirements)

#### FR-01: Hero / About Section & CTA (P0 - MVP)
- **User Story:** Là khách truy cập, tôi muốn xem thông tin tổng quan của team ngay đầu trang để hiểu nhanh định hướng làm việc và đi tới danh sách thành viên.
- **Acceptance Criteria:**
  - [ ] Hiển thị tên team, slogan và mô tả ngắn gọn về định hướng làm việc của nhóm.
  - [ ] Có nút CTA (Call-to-Action) cuộn mượt xuống danh sách thành viên hoặc khu vực liên hệ.
  - [ ] Giao diện gọn gàng, chuyên nghiệp trên cả Desktop và Mobile.

#### FR-02: Team Members Grid — Danh sách 4 thành viên (P0 - MVP)
- **User Story:** Là khách truy cập, tôi muốn xem danh sách thẻ thành viên của cả 4 vai trò (`PM`, `BA`, `FE`, `BE`) để nắm được đội hình và kỹ năng chính của từng người.
- **Acceptance Criteria:**
  - [ ] Hiển thị đầy đủ 4 thẻ thành viên tương ứng với 4 vai trò: `PM`, `BA`, `FE`, `BE`.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện (`avatarUrl`), Họ tên (`fullName`), Vai trò (`role`), Giới thiệu ngắn (`bio`), Danh sách kỹ năng nổi bật (`skills[]` dạng Tags).
  - [ ] Có nút/hành động **Xem chi tiết** (hoặc nhấn vào thẻ) để mở hồ sơ đầy đủ.

#### FR-03: Member Detail View & Contact Links (P0 - MVP)
- **User Story:** Là khách truy cập, tôi muốn nhấn vào từng thành viên để xem kinh nghiệm, dự án tiêu biểu và link liên hệ nhằm đánh giá năng lực và kết nối hợp tác.
- **Acceptance Criteria:**
  - [ ] Khi nhấn vào một thành viên (hoặc nút **Xem chi tiết**), hiển thị thông tin đầy đủ hơn: kinh nghiệm (`experience`), dự án tiêu biểu (`featuredProjects[]`), link liên hệ (`LinkedIn`, `GitHub`, `Email`).
  - [ ] Đảm bảo mở được từ thẻ thành viên và đóng/quay lại danh sách mượt mà trên cả Desktop và Mobile.

#### FR-04: Role Filter — Lọc theo vai trò (P0 - MVP)
- **User Story:** Là khách truy cập, tôi muốn lọc danh sách thành viên theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) để tìm đúng người phụ trách cần xem hoặc liên hệ.
- **Acceptance Criteria:**
  - [ ] Cung cấp bộ lọc với 5 tùy chọn: `All`, `PM`, `BA`, `FE`, `BE` (mặc định `All`).
  - [ ] Khi chọn một vai trò, danh sách thành viên cập nhật đúng theo vai trò đó (từ state hoặc gọi `GET /api/members?role=...`).
  - [ ] Trạng thái nút lọc đang chọn được thể hiện rõ ràng về mặt thị giác.

#### FR-05: Backend Data Model & Dynamic API (P0 - MVP)
- **User Story:** Là Frontend / hệ thống, tôi muốn lấy danh sách và chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`) qua Backend API để không hardcode dữ liệu trên giao diện.
- **Acceptance Criteria:**
  - [ ] Định nghĩa schema thành viên: `id`, `fullName`, `role` (`PM|BA|FE|BE`), `avatarUrl`, `bio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] Cung cấp endpoint `GET /api/members` (hỗ trợ query `?role=PM|BA|FE|BE`).
  - [ ] Cung cấp endpoint `GET /api/members/:id` trả về hồ sơ chi tiết, trả `404` chuẩn khi không tìm thấy.
  - [ ] Sử dụng seed data chuẩn tại `docs/product/team-seed-data.json` cho đủ 4 thành viên (`PM`, `BA`, `FE`, `BE`).

#### FR-06: API Integration, Loading & Error States (P0 - MVP)
- **User Story:** Là khách truy cập, tôi muốn website hiển thị trạng thái tải hoặc thông báo lỗi thân thiện khi API chậm hoặc lỗi để không gặp màn hình trắng hay vỡ giao diện.
- **Acceptance Criteria:**
  - [ ] Kết nối FE với `GET /api/members` và `GET /api/members/:id` (thay thế hoàn toàn dữ liệu tĩnh).
  - [ ] Khi API đang tải: hiển thị skeleton/loading indicator không làm nhảy/vỡ layout.
  - [ ] Khi API lỗi hoặc trả về rỗng: hiển thị thông báo lỗi thân thiện kèm nút thử lại (Retry), không crash ứng dụng.

---

### 3.2. Yêu cầu phi chức năng & Kiểm thử (NFR & QA)

#### NFR-01: Responsive Layout & Performance (P0 - MVP)
- **Acceptance Criteria:**
  - [ ] Desktop (>= 1024px): hiển thị dạng lưới 2 hoặc 4 cột cân đối.
  - [ ] Tablet / Mobile (< 768px): hiển thị 1 cột, nút bấm/thẻ dễ cuộn và thao tác cảm ứng.
  - [ ] Ảnh đại diện tối ưu tải nhanh, có fallback khi ảnh lỗi.

#### QA-01: Kiểm thử tổng thể MVP (API, UI, Responsive & E2E) (P0 - MVP)
- **Acceptance Criteria:**
  - [ ] Kiểm tra API `GET /api/members`, `GET /api/members?role=...`, `GET /api/members/:id` (200 & 404).
  - [ ] Kiểm tra đầy đủ AC1–AC5 trên Desktop và Mobile.
  - [ ] Kiểm tra kịch bản API lỗi / mạng chậm (Loading & Error states).

---

## 4. Phân công & Lộ trình Sprint (theo `open-sdlc-skills`)

**Sprint 1 (2026-11-30 → 2026-12-07 P80):**
- **Critical path:** `FR-05 (BE API)` → `FR-06 (FE-BE Integration)` → `NFR-01 (Responsive)` → `QA-01 (Verify)`.
- **Song song trên FE (trong khi chờ BE):** `FR-01 (Hero)`, `FR-02 (Team Grid)`, `FR-03 (Member Detail)`, `FR-04 (Role Filter)`.

| Hạng mục | Owner | Priority | Size | Estimate (hours) | Start | Target (P80) |
|---|---|---|---|---|---|---|
| `[Epic] Website giới thiệu Team (PM, BA, FE, BE) - MVP` | PM | P0 | L | 8 | 2026-11-30 | 2026-12-07 |
| `[BE] Thiết kế schema & API danh sách / chi tiết thành viên (FR-05)` | BE | P0 | M | 3 | 2026-11-30 | 2026-12-02 |
| `[FE] Dựng Hero / About Section & CTA (FR-01)` | FE | P0 | S | 1 | 2026-11-30 | 2026-12-01 |
| `[FE] Dựng Team Members Grid cho 4 vai trò PM, BA, FE, BE (FR-02)` | FE | P0 | M | 3 | 2026-12-01 | 2026-12-03 |
| `[FE] Xây dựng Member Detail View & Link liên hệ (FR-03)` | FE | P0 | M | 3 | 2026-12-02 | 2026-12-04 |
| `[FE] Tích hợp Role Filter: All, PM, BA, FE, BE (FR-04)` | FE | P0 | S | 2 | 2026-12-02 | 2026-12-03 |
| `[FE] Tích hợp Backend API, Loading & Error states (FR-06)` | FE | P0 | M | 3 | 2026-12-03 | 2026-12-05 |
| `[FE] Tối ưu Responsive Desktop (2-4 cột) & Mobile (1 cột) (NFR-01)` | FE | P0 | S | 2 | 2026-12-04 | 2026-12-05 |
| `[QA] Kiểm thử AC1-AC5, API & Responsive đa thiết bị (QA-01)` | QA | P0 | M | 3 | 2026-12-05 | 2026-12-07 |
| `[BA/PM] Chốt 3 câu hỏi mở cho Sprint sau (Contact form, Dự án tiêu biểu, Admin CMS)` | BA / PM | P1 | S | 1 | 2026-11-30 | 2026-12-04 |

---

## 5. Đã chốt (Decided)

| Câu hỏi | Quyết định từ Stakeholder | Ngày chốt |
|---|---|---|
| **Q1 (Kênh liên hệ):** Có cần form gửi tin nhắn trực tiếp trên web hay chỉ hiển thị link Email/LinkedIn? | **Chỉ hiển thị Gmail:** `tranledangkhoa75@gmail.com` (cùng các link liên hệ LinkedIn/GitHub nếu có), không làm form gửi tin nhắn ở MVP. | 2026-11-30 |
| **Q2 (Dự án tiêu biểu của Team):** Có cần thêm mục Dự án tiêu biểu của Team ở phiên bản tiếp theo không? | **Lấy Profile website giới thiệu Team** làm dự án tiêu biểu gắn trong dữ liệu/hồ sơ, chưa tách trang Portfolio riêng ở MVP. | 2026-11-30 |
| **Q3 (Quản trị dữ liệu thành viên):** Có cần trang Admin để sửa thông tin hay dùng database/seed data? | **Dùng dữ liệu mẫu (seed data)** dựa trên cấu trúc của project tại `docs/product/team-seed-data.json`, chưa làm trang Admin CMS ở MVP. | 2026-11-30 |

---

## 6. Ngoài phạm vi MVP (Out of Scope / Later Phases)
- Form liên hệ gửi email trực tiếp qua SMTP/third-party (đã chốt dùng hiển thị Gmail `tranledangkhoa75@gmail.com` cho MVP).
- Trang Portfolio/Dự án tiêu biểu cấp Team tách riêng (đã chốt lấy Profile website giới thiệu Team làm dự án tiêu biểu trong hồ sơ).
- Trang Admin CMS có đăng nhập/phân quyền để CRUD thành viên (đã chốt dùng seed data JSON cho MVP).
