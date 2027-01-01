# Yêu cầu

## YC-001: Đổi tên thương hiệu thành Chị HR
- Trạng thái: Xong
- Phạm vi: Toàn bộ website, API, dữ liệu mẫu, file tải về
- Mô tả: "Nhân Tâm HR" là tên sai, sửa thành "Chị HR".
- Hoàn thành khi: Không còn "Nhân Tâm HR" hay `nhantamhr` trong mã nguồn và trên các trang.
- Tên pháp lý hiển thị: "Dịch vụ nhân sự Chị HR". Tên miền chính thức: `chihr.vn`.

## YC-002: Hoàn thiện web
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Hoàn thiện web. Người dùng chưa nêu tính năng mới, nên hiểu là sửa lỗi để web sẵn sàng chạy.
- Hoàn thành khi: `lint`, `typecheck`, `build` không lỗi; các trang và form chạy được.
- Ghi chú: Số liệu, giấy phép, đội ngũ và nhận xét khách hàng tạm giữ nguyên theo ý người dùng.

## YC-003: Tính lại trợ cấp thôi việc
- Trạng thái: Xong
- Phạm vi: `/cong-cu/thoi-gian-dong-bhxh`
- Mô tả: Thời gian tính trợ cấp thôi việc phải trừ thời gian đã tham gia BHTN.
- Hoàn thành khi: Đã đóng BHTN toàn bộ thời gian làm việc thì trợ cấp bằng 0; phần còn lại tính 0,5 tháng lương mỗi năm.

## YC-004: Trang quản trị
- Trạng thái: Xong
- Phạm vi: `/admin`
- Mô tả: Trang quản trị để sửa những lỗi nhỏ trên web.
- Hoàn thành khi: Đăng nhập được, sửa nội dung bài viết, dịch vụ, việc làm và thấy thay đổi ngay trên web; xem được yêu cầu tư vấn và hồ sơ ứng tuyển.
- Cần làm rõ: Có cần thêm mới, xóa bài hoặc sửa chữ cố định (trang chủ, chân trang, giới thiệu) trong trang quản trị không?

## YC-005: Đổi màu web sang đen, xanh dương, hồng
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Đổi bộ màu thành black, blue, pink. Làm mẫu trước, hợp thì đổi toàn bộ.
- Hoàn thành khi: Không còn màu xanh rêu, đồng của bộ màu cũ; chữ vẫn dễ đọc.

## YC-006: Đổi font chữ cho dễ đọc
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Đổi font chữ cho dễ đọc.
- Hoàn thành khi: Tiêu đề và nội dung dùng font không chân, đủ dấu tiếng Việt; không còn chữ dưới 0,8rem (trừ tên đường trên bản đồ minh họa); không tràn hay cắt chữ trên máy tính và điện thoại.

## YC-007: Đổi thông tin liên hệ, bỏ thông tin pháp lý
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Bỏ mã số thuế, số giấy phép cho thuê lại lao động và địa chỉ văn phòng. Hotline mới: 0901 455 988. Email mới: tuvanphaplynhanh@gmail.com.
- Hoàn thành khi: Không trang nào còn thông tin cũ; mọi nút gọi và gửi email dùng thông tin mới.
- Ghi chú: Hotline và email khai báo một chỗ ở `src/lib/site.ts`.

## YC-008: Bỏ dịch vụ cho thuê lại lao động
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Chị HR không có giấy phép và không cung cấp dịch vụ cho thuê lại lao động. Còn 7 nhóm dịch vụ.
- Hoàn thành khi: Không trang nào còn giới thiệu dịch vụ này; đường dẫn cũ báo 404.
- Ghi chú: Không viết nội dung nói Chị HR cho thuê lại, phái cử hay cung ứng lao động.

## YC-009: Đưa web lên mạng
- Trạng thái: Xong
- Phạm vi: GitHub, VPS, tên miền `chihr.vn`
- Mô tả: Đưa mã nguồn lên GitHub và chạy web thật trên VPS.
- Hoàn thành khi: `https://chihr.vn` mở được, form và trang quản trị hoạt động.
- Ghi chú: Cách triển khai ở `deploy/HUONG-DAN.md`. Không xóa dữ liệu, không đụng web khác trên VPS.

## YC-010: Sửa số liệu và phần đầu trang chủ
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Kéo tiêu đề trang chủ lên cao. Số bảng lương: trên 382 mỗi tháng. Số doanh nghiệp đang dùng: 358. Bảng "Nhà máy Bắc Ninh" đổi thành "Mẫu vận hành bảng lương".
- Hoàn thành khi: Không trang nào còn số 412, 38.000 hoặc "Nhà máy Bắc Ninh".

## YC-011: Thay dịch vụ tuyển dụng bằng hỗ trợ quyết toán thuế TNCN
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Chị HR không làm tuyển dụng. Thay bằng dịch vụ hỗ trợ quyết toán thuế TNCN, giá từ 100.000đ/nhân sự.
- Hoàn thành khi: Không trang nào còn giới thiệu dịch vụ tuyển dụng; trang dịch vụ mới hiện đúng giá; trang việc làm báo 404.
- Ghi chú: Phần việc làm chỉ ẩn bằng `JOBS_OPEN` trong `src/lib/site.ts`, dữ liệu vẫn giữ. Web ghi rõ doanh nghiệp tự ký và nộp hồ sơ.
- Cần làm rõ: Chị HR có chứng chỉ đại lý thuế hoặc đã đạt đánh giá năng lực nghiệp vụ thuế chưa? Nếu có thì đổi thành dịch vụ trọn gói.

## YC-012: Đổi logo toàn bộ web
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Dùng logo mới: hình tròn xanh có dấu tích hồng và ngôi sao trắng, chữ "Chị HR" xanh đậm.
- Hoàn thành khi: Đầu trang, chân trang, trang quản trị, biểu tượng trên tab, ảnh tác giả blog và ảnh chia sẻ đều dùng logo mới.
- Ghi chú: Trên nền tối chữ "Chị HR" đổi sang trắng. Logo cũ lưu ở `tools/logo-cu/`.

## YC-013: Sửa lỗi 12 bài blog, có trích dẫn văn bản luật
- Trạng thái: Xong
- Phạm vi: `/blog`, các chỗ sai tương tự ở trang dịch vụ, máy tính lương, file tải về
- Mô tả: Sửa 43 lỗi đã thống kê ngày 2027-01-01. Nội dung nói về luật phải dẫn điều khoản và tên văn bản. Bỏ số liệu không có nguồn.
- Hoàn thành khi: Không còn lỗi nào trong bản thống kê; mỗi bài có quy định pháp luật đều có phần căn cứ pháp lý kèm đường dẫn.
- Ghi chú: Số liệu giới thiệu của Chị HR (358 doanh nghiệp, tỷ lệ hài lòng…) không đổi, cần chủ web xác nhận.

## YC-014: Menu "Văn bản luật"
- Trạng thái: Xong
- Phạm vi: Menu, chân trang, trang mới `/van-ban-luat`
- Mô tả: Trang tập hợp các văn bản luật được trích dẫn, lấy từ nguồn uy tín, có link tải.
- Hoàn thành khi: Mở được từ menu; mỗi văn bản có số hiệu, ngày hiệu lực, link nguồn và link tải dùng được.

## YC-015: Bỏ thông tin chứng chỉ ISO 27001
- Trạng thái: Xong
- Phạm vi: Toàn bộ website
- Mô tả: Không giới thiệu Chị HR có chứng chỉ hoặc làm theo tiêu chuẩn ISO 27001.
- Hoàn thành khi: Không trang nào còn nhắc ISO 27001.

## YC-016: Bổ sung văn bản BHXH, BHYT áp dụng từ 01/7/2026
- Trạng thái: Xong
- Phạm vi: `/van-ban-luat`
- Mô tả: Thêm các văn bản còn thiếu theo bài "Tổng hợp công văn, chính sách BHXH, BHYT nổi bật áp dụng từ 01/07/2026" của Thư viện pháp luật.
- Hoàn thành khi: Các văn bản tìm được trên trang nhà nước đều có trong danh mục, kèm link nguồn và link tải.
- Ghi chú: Trang Thư viện pháp luật chặn đọc tự động, danh sách lấy qua tìm kiếm nên có thể còn thiếu. Công văn 302/CSYT-CĐ và 2220/BHXH-QLT chưa tìm được bản trên trang nhà nước.

## YC-017: Bài blog 10 nội dung chủ yếu của hợp đồng lao động từ 01/3/2027
- Trạng thái: Xong
- Phạm vi: `/blog`, mẫu hợp đồng lao động tải về
- Mô tả: Viết bài cùng chủ đề với bài của Thư viện pháp luật, dựa trên văn bản gốc, không chép lại.
- Hoàn thành khi: Bài hiện ở blog, có căn cứ pháp lý và link tải; mẫu hợp đồng đủ 10 nội dung.
