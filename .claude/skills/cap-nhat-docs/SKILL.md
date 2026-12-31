---
name: cap-nhat-docs
description: Dùng khi người dùng đưa ra yêu cầu mới, đổi hoặc bỏ yêu cầu cũ, gửi đặc tả hay phản hồi của khách cho website Chị HR (vd. "thêm trang...", "đổi giá...", "bỏ phần...", "khách muốn...", "cập nhật docs"), hoặc khi vừa làm xong một yêu cầu đã ghi trong docs. Không dùng cho câu hỏi, sửa lỗi chính tả hay sửa lỗi code không làm đổi yêu cầu.
---

# Cập nhật docs khi có yêu cầu mới

Docs phản ánh đúng điều người dùng đã yêu cầu, và được cập nhật trước khi sửa code.

## File cần cập nhật

| File | Nội dung | Cập nhật khi |
|---|---|---|
| `docs/yeu-cau.md` | Yêu cầu đang có hiệu lực, mỗi yêu cầu một mã `YC-001`, `YC-002`... | Luôn luôn |
| `docs/nhat-ky.md` | Lịch sử thay đổi, mới nhất ở trên | Luôn luôn |
| `CLAUDE.md` | Công nghệ, lệnh, cấu trúc, quy ước | Một trong các mục đó thay đổi |

Chưa có `docs/` hoặc file nào thì tạo theo mẫu bên dưới.

## Các bước

1. Đọc `docs/yeu-cau.md`, `docs/nhat-ky.md` và phần code liên quan. Tách tin nhắn thành từng yêu cầu riêng.
2. So từng yêu cầu với docs:
   - Chưa có: thêm mục mới, mã = mã lớn nhất từng xuất hiện trong cả hai file + 1.
   - Đã có, nay thay đổi: sửa ngay tại mục cũ, giữ mã, đặt lại trạng thái `Chưa làm`.
   - Bị bỏ: xóa khỏi `yeu-cau.md`, ghi lý do vào nhật ký. Không dùng lại mã đó.
   - Mâu thuẫn với một yêu cầu khác mà người dùng không nói rõ là thay thế: hỏi người dùng chọn bên nào, giữ nguyên mục cũ cho đến khi có câu trả lời.
3. Ghi đúng điều người dùng nói. Chi tiết còn thiếu ghi vào dòng `Cần làm rõ`, không tự điền.
4. Thêm một dòng nhật ký cho mỗi yêu cầu được thêm, sửa hoặc bỏ.
5. Báo lại ngắn gọn: mã nào thêm, sửa, bỏ, và các câu cần làm rõ.

Nếu người dùng chỉ nhờ cập nhật docs thì dừng ở đây, không sửa code. Nếu họ nhờ làm luôn tính năng thì làm tiếp; câu cần làm rõ nào ảnh hưởng đến cách làm thì hỏi trước.

Khi làm xong và đã kiểm tra một yêu cầu: đổi trạng thái thành `Xong` và thêm một dòng nhật ký.

## Mẫu

`docs/yeu-cau.md`:

```markdown
# Yêu cầu

## YC-001: Lọc việc làm theo địa điểm
- Trạng thái: Chưa làm
- Phạm vi: `/tuyen-dung`
- Mô tả: Người xem chọn địa điểm để lọc danh sách việc làm.
- Hoàn thành khi: Chọn một địa điểm thì chỉ còn việc làm ở địa điểm đó.
- Cần làm rõ: Có cho chọn nhiều địa điểm cùng lúc không?
```

Trạng thái là `Chưa làm`, `Đang làm` hoặc `Xong`. Không còn gì cần hỏi thì bỏ dòng `Cần làm rõ`.

`docs/nhat-ky.md` (ngày theo dạng YYYY-MM-DD, lấy ngày hiện tại):

```markdown
# Nhật ký thay đổi

| Ngày | Mã | Thay đổi |
|---|---|---|
| 2027-01-15 | YC-001 | Thêm: lọc việc làm theo địa điểm |
```

Nội dung trong mẫu chỉ là ví dụ, không chép vào docs thật.
Không ghi mật khẩu, khóa API hay thông tin cá nhân của khách vào docs.
