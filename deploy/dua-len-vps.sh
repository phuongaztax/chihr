#!/usr/bin/env bash
# Đưa web lên VPS. Chạy trên máy cá nhân (Git Bash, Docker đang mở): bash deploy/dua-len-vps.sh
# Thêm --khong-build để dùng lại image đã có. Không xóa gì trên VPS, không đụng web khác.
set -euo pipefail
cd "$(dirname "$0")/.."
source deploy/vps.local
SSH=(-i "$SSH_KEY" -o "UserKnownHostsFile=$KNOWN_HOSTS" -o BatchMode=yes -o ConnectTimeout=15)
vps() { ssh "${SSH[@]}" "$VPS" "$@"; }

vps true || { echo "Không kết nối được VPS."; exit 1; }
[ "${1:-}" = --khong-build ] || docker build -f deploy/Dockerfile -t chihr-web:latest .

echo "== Kiểm tra VPS"
# Cần khoảng 1,5 GB ổ đĩa trống; cổng 8110 phải trống hoặc đang thuộc web này.
vps 'set -e
  free=$(df -Pm / | awk "NR==2{print \$4}"); [ "$free" -gt 1500 ] || { echo "Ổ đĩa chỉ còn ${free} MB"; exit 1; }
  if ss -tlnH | grep -q ":8110 " && ! docker ps --format "{{.Names}}" | grep -qx chihr-web; then echo "Cổng 8110 đang được web khác dùng"; exit 1; fi
  mkdir -p /opt/chihr'

echo "== Chép lên VPS"
# Giữ bản đang chạy làm chihr-web:truoc để quay lại khi cần.
vps 'docker image inspect chihr-web:latest >/dev/null 2>&1 && docker tag chihr-web:latest chihr-web:truoc || true'
docker save chihr-web:latest | gzip | vps 'gunzip | docker load'
scp -q "${SSH[@]}" deploy/docker-compose.yml deploy/cai-dat.sh deploy/schema.sql deploy/Caddyfile.chihr "$VPS:/opt/chihr/"
vps 'sh /opt/chihr/cai-dat.sh'

echo "== Tên miền và HTTPS"
vps 'set -e
  F=/opt/caddy/Caddyfile
  if grep -Eq "^(https?://)?chihr\.vn" "$F"; then echo "Caddy đã có chihr.vn"; exit 0; fi
  PORT=$(sed -n "s/^WEB_PORT=//p" /opt/chihr/.env)
  BAK=$F.bak-$(date +%Y%m%d-%H%M%S); cp "$F" "$BAK"
  sed "s/__PORT__/$PORT/" /opt/chihr/Caddyfile.chihr >> "$F"
  if docker exec caddy caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/tmp/chihr-caddy.log 2>&1 \
    && docker exec caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile >>/tmp/chihr-caddy.log 2>&1; then
    echo "Đã thêm chihr.vn vào Caddy (bản cũ: $BAK)"
  else
    cat "$BAK" > "$F"; tail -5 /tmp/chihr-caddy.log; echo "Cấu hình Caddy lỗi, đã trả về bản cũ"; exit 1
  fi'
echo "Xong. Kiểm tra: https://chihr.vn"
