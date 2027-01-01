import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Đóng gói gọn để chạy trong Docker trên VPS, xem deploy/HUONG-DAN.md
  output: "standalone",
  async redirects() {
    return [{ source: "/dich-vu/dich-vu-tuyen-dung", destination: "/dich-vu/quyet-toan-thue-tncn", permanent: false }];
  },
};

export default nextConfig;
