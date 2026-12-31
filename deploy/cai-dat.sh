#!/bin/sh
# Chạy trên VPS trong /opt/chihr. Chạy lại nhiều lần vẫn an toàn, không xóa dữ liệu.
set -eu
cd "$(dirname "$0")"
rand() { head -c 48 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | cut -c1-24; }

if [ ! -f .env ]; then
  umask 077
  PORT=${WEB_PORT:-8097}
  printf 'POSTGRES_PASSWORD=%s\nADMIN_PASSWORD=%s\nWEB_PORT=%s\n' "$(rand)" "$(rand)" "$PORT" > .env
  echo "Đã tạo .env, mật khẩu trang quản trị ở dòng ADMIN_PASSWORD."
fi
PORT=$(sed -n 's/^WEB_PORT=//p' .env)
URL=http://127.0.0.1:$PORT

wait_web() {
  i=0
  until curl -fsS -o /dev/null --max-time 5 "$URL/lien-he"; do
    i=$((i + 1))
    [ "$i" -lt 40 ] || { docker compose logs --tail 40; exit 1; }
    sleep 2
  done
}

docker compose up -d
wait_web

# Chỉ nạp nội dung ban đầu khi chưa có dịch vụ và bài viết nào.
ROWS=$(docker exec chihr-db psql -U chihr -d chihr -Atc 'select (select count(*) from hr_posts) + (select count(*) from hr_services)')
if [ "$ROWS" = 0 ]; then
  TOKEN=$(rand)
  ADMIN_SEED_TOKEN=$TOKEN docker compose up -d web
  wait_web
  curl -fsS -X POST -H "Authorization: Bearer $TOKEN" "$URL/api/admin/seed"
  echo
  docker compose up -d web # tắt lại API nạp dữ liệu
  wait_web
fi
docker compose ps
echo "Web chạy ở $URL"
