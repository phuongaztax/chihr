# Chị HR – Website dịch vụ nhân sự

Website tiếng Việt giới thiệu dịch vụ HR: dịch vụ, bảng giá, blog, công cụ tính lương/BHXH, tài nguyên, tuyển dụng, liên hệ.

## Đặc tả

- Yêu cầu được ghi ở `docs/yeu-cau.md`, lịch sử thay đổi ở `docs/nhat-ky.md`. Chưa có hai file này nghĩa là chưa có đặc tả.
- Khi có yêu cầu mới, thay đổi hoặc bỏ yêu cầu: dùng skill `cap-nhat-docs` trước khi sửa code.
- Không tự suy đoán yêu cầu nghiệp vụ; thiếu thông tin thì hỏi trước khi làm.

## Công nghệ

Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, PostgreSQL + Drizzle ORM.

## Lệnh

```bash
npm install
npm run local         # web + PostgreSQL riêng tại .data/pg, tự tạo .env nếu chưa có
npm run dev           # chỉ web, dùng DATABASE_URL sẵn có
npm run lint
npm run typecheck
npm run build
npx drizzle-kit push   # đồng bộ schema lên DB trong DATABASE_URL
```

- Dự án chưa có bộ test. Kiểm tra thay đổi bằng `lint`, `typecheck` và `build`.
- Biến môi trường: chép `.env.example` thành `.env`. Build không cần DB; thiếu `DATABASE_URL` thì trang hiển thị dữ liệu mẫu và form báo lỗi.

## Cấu trúc

- `src/app/`: các trang (đường dẫn tiếng Việt không dấu, vd. `/bang-gia`) và API trong `src/app/api/`
- `src/components/`: `ui/`, `layout/`, `home/`, `blocks/`, `tools/`
- `src/db/schema.ts`: schema Drizzle, tên bảng có tiền tố `hr_`
- `src/lib/repo.ts`: các hàm truy vấn DB dùng chung
- `src/lib/site.ts`: `SITE_URL`, lấy từ `NEXT_PUBLIC_SITE_URL`; không ghi cứng tên miền ở nơi khác
- `src/lib/content.ts`: nạp nội dung trang; DB lỗi hoặc rỗng thì dùng dữ liệu mẫu
- `src/app/admin/`: trang quản trị; ô nhập và cách kiểm tra khai báo ở `src/lib/admin-fields.ts`
- `src/data/`: dữ liệu mẫu, dùng cho cả seed và phương án dự phòng ở trên
- `src/data/van-ban-luat.ts`: danh mục văn bản luật ở `/van-ban-luat`. Bài viết dẫn tới bằng `/van-ban-luat#<id>`, cuối bài có mục "Căn cứ pháp lý"; thêm văn bản mới thì chỉ dùng link của cơ quan nhà nước
- `public/brand/`: logo đang dùng (SVG); ảnh gốc là `tools/logo-goc/chi-hr-logo-2027.png`, logo cũ ở `tools/logo-cu/`. Đổi biểu tượng thì sửa cả `src/app/icon.svg` và `src/app/apple-icon.png`

## Quy ước

- Tên thương hiệu là "Chị HR", không dùng "Nhân Tâm HR".
- API không trả lỗi gốc của DB cho trình duyệt; ghi log ở máy chủ và trả thông báo chung.
- Nội dung nói về luật phải dẫn điều khoản, số hiệu văn bản; không đưa số liệu không có nguồn.
- Nội dung hiển thị và thông báo lỗi API viết bằng tiếng Việt có dấu.
- Mọi trang và server action trong `/admin` phải gọi `requireAdmin()` đầu tiên (trừ đăng nhập, đăng xuất).
- Import nội bộ qua alias `@/`.
- Bộ màu: đen, xanh dương, hồng. Trên nền tối dùng `text-amber-soft` hoặc `text-mint` cho chữ nhỏ, không dùng `text-brass`; banner lớn dùng `grad-deep`.
- Hotline, email lấy từ `src/lib/site.ts`, không ghi trực tiếp trong trang.
- Dùng màu và font khai báo trong `@theme` của `src/app/globals.css`, không ghi mã màu trực tiếp.

## Lưu ý

- Khi DB đã có nội dung, web đọc từ DB; sửa `src/data/` không làm web thay đổi. Sửa nội dung qua `/admin`.
- `/admin` bị tắt khi `ADMIN_PASSWORD` trống hoặc dưới 12 ký tự.
- `POST /api/admin/seed` xóa sạch bài viết, dịch vụ, việc làm, danh mục rồi nạp lại dữ liệu mẫu. API này cần `Authorization: Bearer <ADMIN_SEED_TOKEN>` và bị tắt khi thiếu biến đó. Không gọi trên DB có dữ liệu thật.
