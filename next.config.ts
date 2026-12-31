import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Đóng gói gọn để chạy trong Docker trên VPS, xem deploy/HUONG-DAN.md
  output: "standalone",
};

export default nextConfig;
