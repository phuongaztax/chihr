import type { ReactElement, SVGProps } from "react";

export type IconKey =
  | "payroll"
  | "recruit"
  | "staffing"
  | "compliance"
  | "hris"
  | "cb"
  | "training"
  | "virtual"
  | "arrow"
  | "check"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "search"
  | "menu"
  | "close"
  | "chevron"
  | "quote"
  | "users"
  | "doc"
  | "shield"
  | "spark"
  | "calendar"
  | "trend"
  | "scale";

const paths: Record<IconKey, ReactElement> = {
  payroll: (
    <>
      <path d="M3 6.5h18v11H3z" />
      <path d="M7.5 10.2h4.2M7.5 13.8h2.4" />
      <circle cx="16.6" cy="12" r="2.3" />
    </>
  ),
  recruit: (
    <>
      <circle cx="10.5" cy="9" r="4.5" />
      <path d="M14 12.6l4.6 4.6" />
      <path d="M3.2 20c1.3-2.6 4-4 7.3-4" />
    </>
  ),
  staffing: (
    <>
      <circle cx="8" cy="7.5" r="3" />
      <path d="M3 19c0-3 2.3-4.8 5-4.8s5 1.8 5 4.8" />
      <path d="M15 12.5h6M18 9.5l3 3-3 3" />
    </>
  ),
  compliance: (
    <>
      <path d="M12 3.2l7 2.6v5.4c0 4.4-2.9 7.5-7 9-4.1-1.5-7-4.6-7-9V5.8z" />
      <path d="M9 11.8l2.2 2.2 4-4.2" />
    </>
  ),
  hris: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v11.6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" />
      <path d="M5 11.8c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
    </>
  ),
  cb: (
    <>
      <path d="M4 20V9M10 20V4M16 20v-7M22 20H2" />
      <circle cx="20" cy="6" r="2" />
    </>
  ),
  training: (
    <>
      <path d="M2.6 8.4L12 4.2l9.4 4.2L12 12.6z" />
      <path d="M6.4 10.6v4.2c0 1.6 2.5 2.9 5.6 2.9s5.6-1.3 5.6-2.9v-4.2" />
      <path d="M21.4 8.4v5.2" />
    </>
  ),
  virtual: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4.4" cy="6" r="2" />
      <circle cx="19.6" cy="6" r="2" />
      <circle cx="4.4" cy="18" r="2" />
      <circle cx="19.6" cy="18" r="2" />
      <path d="M6 7.2l3.8 2.9M18 7.2l-3.8 2.9M6 16.8l3.8-2.9M18 16.8l-3.8-2.9" />
    </>
  ),
  arrow: <path d="M4 12h15m0 0l-5.5-5.5M19 12l-5.5 5.5" />,
  check: <path d="M4.5 12.5l4.6 4.6L19.5 6.8" />,
  phone: (
    <path d="M6.2 3.6h2.6l1.5 3.7-2 1.4a11.4 11.4 0 006.3 6.3l1.4-2 3.7 1.5v2.6c0 1.2-1 2.1-2.2 2A17.3 17.3 0 014.2 5.8c-.1-1.2.8-2.2 2-2.2z" />
  ),
  mail: (
    <>
      <path d="M3 6.5h18v11H3z" />
      <path d="M3.6 7l8.4 6 8.4-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4.2-4.8 6.3-8.2 6.3-10.5A6.3 6.3 0 005.7 10.5C5.7 12.8 7.8 16.2 12 21z" />
      <circle cx="12" cy="10.3" r="2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.2V12l3.3 2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.6" />
      <path d="M16 16l4.4 4.4" />
    </>
  ),
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />,
  close: <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />,
  chevron: <path d="M6 9.5l6 6 6-6" />,
  quote: (
    <path d="M9.5 6.5C6.7 8 5.2 10.2 5.2 13c0 2.6 1.4 4.5 3.6 4.5 1.9 0 3.2-1.3 3.2-3.1 0-1.8-1.2-3-2.9-3-.3 0-.6 0-.8.1.3-1.4 1.4-2.7 3.2-3.7zm8.6 0c-2.8 1.5-4.3 3.7-4.3 6.5 0 2.6 1.4 4.5 3.6 4.5 1.9 0 3.2-1.3 3.2-3.1 0-1.8-1.2-3-2.9-3-.3 0-.6 0-.8.1.3-1.4 1.4-2.7 3.2-3.7z" />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20c0-3.4 2.8-5.4 6.2-5.4S15.2 16.6 15.2 20" />
      <path d="M16.4 5.4a3.4 3.4 0 010 5.4M18 14.9c2 .7 3.2 2.4 3.2 5.1" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3.2h8.4L19 8v12.8H6z" />
      <path d="M14 3.4V8.4h4.8M8.8 13h6.4M8.8 16.6h4.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.4l7 2.4v5.6c0 4.2-2.8 7.2-7 8.6-4.2-1.4-7-4.4-7-8.6V5.8z" />
      <path d="M12 8.4v4.2M12 15.6h.01" />
    </>
  ),
  spark: (
    <path d="M12 2.8l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2zM18.6 16.4l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" />
  ),
  calendar: (
    <>
      <path d="M3.5 6.4h17v14h-17z" />
      <path d="M3.5 10.6h17M8 3.4v4M16 3.4v4M7.4 14.6h3.2M13.4 14.6h3.2" />
    </>
  ),
  trend: (
    <>
      <path d="M3.4 17.4l5.2-5.6 3.6 3.2 5-6.2" />
      <path d="M17.2 8.8h3.6v3.6" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4.2v15.4M6.6 19.6h10.8" />
      <path d="M4 8.6l-2 5.2a3.4 3.4 0 006.8 0L6.8 8.6M17.2 8.6l-2 5.2a3.4 3.4 0 006.8 0l-2-5.2" />
      <path d="M4.6 8.6h14.8" />
    </>
  ),
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconKey;
  size?: number;
}

export function Icon({ name, size = 24, strokeWidth = 1.6, ...rest }: IconProps) {
  const solid = name === "quote" || name === "spark" || name === "phone";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

const BRAND_SRC = {
  light: "/brand/chi-hr-logo.svg",
  dark: "/brand/chi-hr-logo-dark.svg",
} as const;

/**
 * Logo thương hiệu Chị HR (vector, nền trong suốt).
 * - tone="light": chữ xanh trên nền sáng (header, trang nội dung)
 * - tone="dark": chữ trắng trên nền tối (footer)
 * File dùng trên web ở public/brand/, ảnh gốc ở tools/logo-goc/chi-hr-logo-2027.png.
 */
export function Logo({
  className = "",
  tone = "light",
  alt = "Chị HR",
}: {
  className?: string;
  tone?: "light" | "dark";
  alt?: string;
}) {
  return (
    <img
      src={BRAND_SRC[tone]}
      alt={alt}
      width={1630}
      height={512}
      decoding="async"
      className={`h-10 w-auto shrink-0 select-none sm:h-11 ${className}`}
    />
  );
}

/** Biểu tượng tròn của logo — dùng cho favicon và avatar tác giả. */
export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <img
      src="/brand/chi-hr-icon.svg"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      loading="lazy"
      className={`select-none object-contain ${className}`}
    />
  );
}
