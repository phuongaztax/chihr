import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="grain relative overflow-hidden">
      <div className="rule-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-[900px] flex-col items-center px-6 py-28 text-center">
        <p className="font-display text-[6rem] leading-none text-brass/70">404</p>
        <h1 className="font-display mt-3 text-[2.2rem] leading-tight text-ink sm:text-[2.8rem]">
          Trang này không tồn tại — nhưng hồ sơ của bạn thì vẫn còn ở đó
        </h1>
        <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
          Có thể đường link đã đổi, hoặc bạn đang tìm một bài viết cũ. Thử quay lại bảng tin nhân sự,
          xem danh mục dịch vụ, hoặc dùng công cụ tính lương.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            { href: "/", label: "Trang chủ", icon: "arrow" as const },
            { href: "/blog", label: "Blog nhân sự", icon: "doc" as const },
            { href: "/dich-vu", label: "Dịch vụ", icon: "users" as const },
            { href: "/cong-cu/tinh-luong", label: "Máy tính lương", icon: "payroll" as const },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-5 py-3 text-[0.9rem] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-forest hover:text-forest"
            >
              <Icon name={l.icon} size={17} /> {l.label}
            </Link>
          ))}
        </div>
        <Link
          href="/lien-he"
          className="mt-8 rounded-full grad-brand px-6 py-3.5 text-[0.92rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
        >
          Cần gấp? Liên hệ chúng tôi
        </Link>
      </div>
    </div>
  );
}
