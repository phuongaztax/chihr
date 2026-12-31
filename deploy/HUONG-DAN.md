# Đưa web Chị HR lên VPS

| Thành phần | Giá trị |
|---|---|
| Thư mục trên VPS | `/opt/chihr` |
| Web | container `chihr-web`, cổng `127.0.0.1:8097`, khoảng 55 MB RAM |
| Cơ sở dữ liệu | container `chihr-db` (PostgreSQL 17), dữ liệu ở volume `chihr-pgdata`, khoảng 40 MB RAM |
| Mật khẩu | `/opt/chihr/.env`, tự sinh lần cài đầu |
| HTTPS | Caddy dùng chung ở `/opt/caddy` |

## Cài lần đầu và cập nhật bản mới
Cùng một lệnh, chạy trong thư mục dự án bằng Git Bash, Docker Desktop đang mở:

```bash
bash deploy/dua-len-vps.sh
```

Địa chỉ VPS và khóa SSH nằm ở `deploy/vps.local` (không đưa lên GitHub), gồm `VPS`, `SSH_KEY`, `KNOWN_HOSTS`.

Nội dung ban đầu chỉ được nạp khi cơ sở dữ liệu trống. Cập nhật bản mới không đổi bài viết, dịch vụ đang có trên web thật; sửa chúng ở `/admin`.

## Việc thường dùng (trên VPS, trong `/opt/chihr`)

| Việc | Lệnh |
|---|---|
| Xem mật khẩu quản trị | `grep ADMIN_PASSWORD .env` |
| Trạng thái | `docker compose ps` |
| Nhật ký lỗi | `docker logs --tail 100 chihr-web` |
| Sao lưu dữ liệu | `docker exec chihr-db pg_dump -U chihr -Fc chihr > sao-luu-$(date +%F).dump` |
| Quay về bản trước | `docker tag chihr-web:truoc chihr-web:latest && docker compose up -d` |

Không chạy `docker compose down -v`: lệnh đó xóa sạch dữ liệu.

`schema.sql` chỉ chạy khi cơ sở dữ liệu còn trống. Khi đổi `src/db/schema.ts`, xuất lại bằng `npx drizzle-kit export --sql > deploy/schema.sql` và cập nhật bảng trên VPS bằng tay.
