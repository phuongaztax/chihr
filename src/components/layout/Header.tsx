"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, Logo, type IconKey } from "@/components/ui/Icon";
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from "@/lib/site";

type NavService = { slug: string; title: string; tagline: string; icon: IconKey };
type TickItem = { title: string; slug: string };

const NAV = [
  { href: "/dich-vu", label: "Dịch vụ", mega: true },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/cong-cu/tinh-luong", label: "Công cụ" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
  { href: "/blog", label: "Blog nhân sự" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
];

const FALLBACK: NavService[] = [
  { slug: "dich-vu-payroll", title: "Tiền lương & Bảo hiểm", tagline: "Chốt bảng lương đúng hẹn, không sai sót", icon: "payroll" },
  { slug: "dich-vu-tuyen-dung", title: "Tuyển dụng theo nhu cầu", tagline: "RPO & headhunt cấp tốc 15 ngày", icon: "recruit" },
  { slug: "tu-van-luat-lao-dong", title: "Tư vấn tuân thủ luật lao động", tagline: "Nội quy, hợp đồng, xử lý kỷ luật", icon: "compliance" },
  { slug: "so-hoa-nhan-su", title: "Số hoá hồ sơ nhân sự", tagline: "HRIS + chữ ký số, hợp đồng điện tử", icon: "hris" },
  { slug: "thiet-ke-cb-kpi", title: "Thiết kế C&B & KPI", tagline: "Thang lương 3P, quỹ lương, đánh giá", icon: "cb" },
  { slug: "dao-tao-nhan-su", title: "Đào tạo & phát triển", tagline: "Upskill quản lý cấp trung, Onboarding", icon: "training" },
  { slug: "hr-as-a-service", title: "HR-as-a-Service", tagline: "Bộ phận nhân sự ảo trọn gói", icon: "virtual" },
];

export default function Header({
  services: initialServices,
  ticker,
}: {
  services?: NavService[];
  ticker?: TickItem[];
}) {
  const list = initialServices?.length ? initialServices : FALLBACK;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [items, setItems] = useState<TickItem[]>(ticker ?? []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Đóng menu khi chuyển trang
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMega(false);
  }

  useEffect(() => {
    if (ticker?.length) return;
    fetch("/api/posts?limit=6")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.posts) {
          setItems(
            d.posts.slice(0, 5).map((p: { title: string; slug: string }) => ({
              title: p.title,
              slug: p.slug,
            })),
          );
        }
      })
      .catch(() => {});
  }, [ticker]);

  const tickerRow =
    items.length > 0 ? (
      <div className="flex items-center gap-4 overflow-hidden">
        <span className="flex shrink-0 items-center gap-1.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-amber-soft">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-brass" /> Tin mới
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="marquee-track whitespace-nowrap">
            {[0, 1].map((dup) => (
              <span key={dup} className="flex items-center">
                {items.map((t) => (
                  <Link
                    key={`${dup}-${t.slug}`}
                    href={`/blog/${t.slug}`}
                    className="mr-10 text-[0.8rem] text-mint/80 transition-colors hover:text-paper-soft"
                  >
                    {t.title}
                  </Link>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    ) : (
      <span className="text-[0.8rem] text-mint/80">
        Đang tải bảng tin nhân sự…
      </span>
    );

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`hidden grad-dark text-paper-soft transition-all duration-500 lg:block ${
          scrolled ? "h-0 overflow-hidden opacity-0" : "h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-[1240px] items-center gap-6 px-6">
          {tickerRow}
          <div className="hidden shrink-0 items-center gap-5 border-l border-paper-soft/15 pl-5 text-[0.8rem] text-mint/80 xl:flex">
            <a href={PHONE_HREF} className="flex items-center gap-1.5 hover:text-paper-soft">
              <Icon name="phone" size={14} /> {PHONE}
            </a>
            <a href={EMAIL_HREF} className="flex items-center gap-1.5 hover:text-paper-soft">
              <Icon name="mail" size={14} /> {EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-line/70 bg-paper-soft/95 backdrop-blur-md shadow-[0_10px_30px_-24px_rgba(10,10,18,0.5)]"
            : "border-transparent bg-paper"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-6">
          <Link href="/" className="flex items-center gap-3.5 py-3" aria-label="Chị HR — Trang chủ">
            <Logo />
            <span className="hidden h-8 w-px bg-line xl:block" aria-hidden="true" />
            <span className="hidden leading-tight xl:block">
              <span className="block text-[0.84rem] font-semibold text-ink">Dịch vụ nhân sự</span>
              <span className="eyebrow block text-[0.8rem]">Bảng tin nhân sự mới nhất</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.mega && setMega(true)}
              >
                <Link
                  href={item.href}
                  onFocus={() => item.mega && setMega(true)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                    pathname.startsWith(item.href)
                      ? "bg-forest/10 text-forest"
                      : "text-ink-soft hover:bg-forest/8 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {item.mega ? (
                    <Icon
                      name="chevron"
                      size={14}
                      className={`transition-transform ${mega ? "rotate-180" : ""}`}
                    />
                  ) : null}
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/lien-he"
              className="hidden rounded-full grad-brand px-5 py-2.5 text-[0.88rem] font-semibold text-paper-soft shadow-card transition-all hover:-translate-y-0.5 hover:bg-ink sm:inline-flex"
            >
              Đặt lịch tư vấn
            </Link>
            <button
              type="button"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-line bg-paper-soft p-2.5 text-ink lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        {/* mega menu dịch vụ */}
        <div
          className={`absolute inset-x-0 top-full hidden origin-top border-b border-line bg-paper-soft transition-all duration-300 lg:block ${
            mega
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0"
          }`}
          onMouseEnter={() => setMega(true)}
        >
          <div className="mx-auto grid max-w-[1240px] gap-x-10 gap-y-1 px-6 py-8 md:grid-cols-2 xl:grid-cols-4">
            {list.map((s) => (
              <Link
                key={s.slug}
                href={`/dich-vu/${s.slug}`}
                className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-mint/35"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest transition-colors group-hover:bg-ink group-hover:text-paper-soft">
                  <Icon name={s.icon ?? "spark"} size={20} />
                </span>
                <span>
                  <span className="block text-[0.92rem] font-semibold text-ink">{s.title}</span>
                  <span className="mt-0.5 block text-[0.8rem] leading-snug text-ink-soft">
                    {s.tagline}
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="border-t border-line/70">
            <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-6 py-3.5 text-[0.82rem] text-ink-soft">
              <span>
                Đang dùng 1.200+ bảng lương/tháng cho doanh nghiệp tại 18 tỉnh thành.
              </span>
              <Link href="/bang-gia" className="link-arrow font-semibold text-forest">
                Xem bảng giá dịch vụ →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 top-[60px] z-40 bg-ink/40 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      >
        <div
          className={`ml-auto h-full w-[86%] max-w-sm overflow-y-auto bg-paper-soft px-5 pb-10 pt-6 transition-transform duration-400 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <p className="eyebrow">Điều hướng</p>
          <div className="mt-4 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="border-b border-line/70 py-3.5 text-[1.05rem] font-semibold text-ink"
              >
                {n.label}
              </Link>
            ))}
          </div>
          <p className="eyebrow mt-7">Dịch vụ nổi bật</p>
          <div className="mt-3 grid gap-2">
            {list.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={`/dich-vu/${s.slug}`}
                className="flex items-center gap-2.5 rounded-xl bg-mint/25 px-3 py-2.5 text-[0.88rem] text-ink"
              >
                <Icon name={s.icon ?? "spark"} size={18} className="text-forest" />
                {s.title}
              </Link>
            ))}
          </div>
          <Link
            href="/lien-he"
            className="mt-7 flex justify-center rounded-full grad-brand px-5 py-3.5 font-semibold text-paper-soft"
          >
            Đặt lịch tư vấn miễn phí
          </Link>
          <a
            href={PHONE_HREF}
            className="mt-4 flex items-center justify-center gap-2 text-[0.9rem] font-semibold text-forest"
          >
            <Icon name="phone" size={16} /> Hotline {PHONE}
          </a>
        </div>
      </div>
    </header>
  );
}
