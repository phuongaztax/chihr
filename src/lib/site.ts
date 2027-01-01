/** Địa chỉ gốc của website, dùng cho SEO, sitemap và dữ liệu có cấu trúc. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://chihr.vn").replace(/\/+$/, "");

/** Phần việc làm (/tuyen-dung) đang ẩn vì Chị HR không làm tuyển dụng. Dữ liệu vẫn giữ. */
export const JOBS_OPEN = false;

/** Hotline và email hiển thị trên toàn website. Đổi ở đây là đổi mọi nơi. */
export const PHONE = "0901 455 988";
export const EMAIL = "tuvanphaplynhanh@gmail.com";
export const PHONE_HREF = `tel:${PHONE.replace(/\s/g, "")}`;
export const EMAIL_HREF = `mailto:${EMAIL}`;
