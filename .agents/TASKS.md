# 🚀 EduKids Master Task Board

---

## ⚙️ BACKEND (CMS, Authentication & REST APIs)

### 🔴 TODO
- [ ] **[BE-001] Thiết kế Database Schema cho Module Nội dung (Tiếng Anh & Toán)**
  - *Description:* Thiết kế CSDL (PostgreSQL/MongoDB) cho từ vựng, bài tập phonics, toán đố, đáp án và tài khoản Admin.
  - *Acceptance Criteria:* Migration scripts / Models được tạo thành công, bao gồm validation schema đúng chuẩn.

- [ ] **[BE-002] Xây dựng CRUD API quản lý nội dung môn học cho Admin**
  - *Description:* Viết các REST API endpoints cho phép Admin thêm, sửa, xóa, và liệt kê các bài học trên CMS.
  - *Acceptance Criteria:* Endpoints `GET/POST/PUT/DELETE /api/v1/content` hoạt động chuẩn xác, bảo vệ bằng JWT Middleware, trả về JSON chuẩn.

- [ ] **[BE-003] Xây dựng hệ thống Authentication & Authorization cho Admin CMS**
  - *Description:* API Đăng nhập, Đăng xuất, Refresh Token cho Admin quản trị.
  - *Acceptance Criteria:* Trả về JWT Access Token hợp lệ, kiểm tra phân quyền đúng vai trò (Role-based access).

- [ ] **[BE-004] Xây dựng API Service tích hợp với AI Agent (Content Auto-Generator)**
  - *Description:* API endpoint kết nối với LLM để tự động sinh câu hỏi/bài học chuẩn JSON dựa trên file skill `.agents/`.
  - *Acceptance Criteria:* Endpoint `/api/v1/ai/generate` nhận prompt, đọc rule skill và trả về JSON chuẩn cấu trúc.

---

### 🟡 IN_PROGRESS
- [~] **[BE-000] Khởi tạo cấu trúc Backend Node.js / Express & Kết nối CSDL**
  - *Description:* Dựng khung ứng dụng Backend, cấu hình môi trường (.env), Logger, Error Handling Middleware.

---

### 🟢 DONE / TEST PASSED
*(Các task đã hoàn tất và test pass sẽ được di chuyển vào đây)*

---

## 🎨 FRONTEND (Kids Learning Application UI)

### 🔴 TODO
- [ ] **[FE-001] Xây dựng Layout & Component Bài học Từ vựng (Vocabulary Card)**
  - *Description:* Tạo giao diện thẻ học từ vựng cho bé theo Design System (Font Fredoka, Bo góc 24px, Nút bấm 3D tactile).
  - *Acceptance Criteria:* Render mượt mà từ dữ liệu JSON, responsive, hỗ trợ kích thước nút bấm lớn phù hợp với trẻ 4-8 tuổi.

- [ ] **[FE-002] Tích hợp API kết nối Frontend với Backend CRUD API (kết nối BE-002)**
  - *Description:* Sử dụng React Query / Axios để fetch danh sách bài học từ Backend về hiển thị trên giao diện app.
  - *Acceptance Criteria:* Dữ liệu hiển thị đúng chuẩn, handling loading state và error state thân thiện với bé.

- [ ] **[FE-003] Xây dựng Màn hình Bài tập Toán đố tương tác (Math Quiz)**
  - *Description:* Màn hình làm bài tập toán với visual tượng hình (emoji kẹo, quả), âm thanh khích lệ và hiệu ứng pháo hoa khi trả lời đúng.
  - *Acceptance Criteria:* Tích hợp Framer Motion animation, nút bấm phản hồi tức thì, xử lý đúng/sai theo đúng schema `/kids-math`.

- [ ] **[FE-004] Xây dựng Giao diện Admin CMS cho Quản trị viên**
  - *Description:* Màn hình Dashboard cho Admin đăng nhập, xem danh sách bài học và tự tạo bài học mới bằng AI hoặc thủ công.
  - *Acceptance Criteria:* Đăng nhập lấy JWT Token, form nhập liệu đầy đủ validation, có nút "Auto-Generate by AI".

---

### 🟡 IN_PROGRESS
- [~] **[FE-000] Khởi tạo cấu trúc Frontend React + Tailwind CSS + Framer Motion**
  - *Description:* Dựng ứng dụng cơ bản, cấu hình Tailwind CSS, Font chữ và Router.

---

### 🟢 DONE / TEST PASSED
- [x] **[FE-005] Chuyển đổi toàn bộ hệ thống Typography sang font Unicode hỗ trợ tiếng Việt hoàn chỉnh (Nunito, Baloo 2, Quicksand)**
  - *Description:* Cấu hình Next.js Google Fonts và Tailwind theme với `subsets: ["latin", "vietnamese"]` sử dụng bộ ba font Baloo 2 (Fun/Tactile Buttons), Nunito (Display/Headings), và Quicksand (Body/Bilingual text). Khắc phục triệt để lỗi vỡ dấu tiếng Việt.
  - *Acceptance Criteria:* Toàn bộ các ký tự Unicode tiếng Việt hiển thị đồng nhất, không lỗi font, build Next.js thành công 100%.
  - *QA Verification:* `npm run build` PASS (12/12 static pages & routes compiled), kiểm tra toàn bộ glyphs tiếng Việt có dấu chuẩn xác, tương thích ngược với CSS fallback variables (`--font-outfit`, `--font-fredoka`).

---

*Cập nhật lần cuối: 2026-10-22*