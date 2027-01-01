import Link from "next/link";
import { Icon, Logo } from "@/components/ui/Icon";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from "@/lib/site";

const SERVICE_LINKS = [
  { href: "/dich-vu/dich-vu-payroll", label: "Dịch vụ payroll & bảo hiểm" },
  { href: "/dich-vu/quyet-toan-thue-tncn", label: "Hỗ trợ quyết toán thuế TNCN" },
  { href: "/dich-vu/tu-van-luat-lao-dong", label: "Tư vấn luật lao động" },
  { href: "/dich-vu/so-hoa-nhan-su", label: "Số hoá hồ sơ nhân sự" },
  { href: "/dich-vu/thiet-ke-cb-kpi", label: "Thiết kế C&B & KPI" },
  { href: "/dich-vu/hr-as-a-service", label: "HR-as-a-Service" },
];

const RESOURCE_LINKS = [
  { href: "/blog", label: "Blog nhân sự" },
  { href: "/van-ban-luat", label: "Văn bản luật (tải PDF)" },
  { href: "/blog/chu-de/luat-lao-dong", label: "Chuyên đề luật lao động" },
  { href: "/blog/chu-de/tien-luong-bao-hiem", label: "Tiền lương – bảo hiểm" },
  { href: "/cong-cu/tinh-luong", label: "Máy tính lương & thuế TNCN" },
  { href: "/cong-cu/thoi-gian-dong-bhxh", label: "Tra thời gian đóng BHXH" },
  { href: "/tai-nguyen", label: "Tải mẫu biểu HR" },
];

export default function Footer() {
  return (
    <footer className="grain edge-grad relative mt-24 overflow-hidden pb-16 grad-dark text-paper-soft sm:pb-6">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1240px] px-5 pt-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo tone="dark" alt="Chị HR" />
            </div>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-mint/80">
              <strong className="text-paper-soft">Dịch vụ nhân sự Chị HR</strong> — đối tác vận hành
              nhân sự cho doanh nghiệp Việt từ năm 2011: payroll, hồ sơ thuế TNCN, tuân thủ pháp luật và chuyển
              đổi số phòng nhân sự.
            </p>
            <div className="mt-6 grid gap-2.5 text-[0.9rem] text-mint/85">
              <a href={PHONE_HREF} className="flex items-center gap-2.5 hover:text-paper-soft">
                <Icon name="phone" size={17} className="text-brass" /> Hotline {PHONE} (8:00–18:00)
              </a>
              <a href={EMAIL_HREF} className="flex items-center gap-2.5 hover:text-paper-soft">
                <Icon name="mail" size={17} className="text-brass" /> {EMAIL}
              </a>
              <span className="flex items-start gap-2.5">
                <Icon name="clock" size={17} className="mt-0.5 text-brass" />
                <span>Thứ Hai – Thứ Sáu · 8:00–17:30 (hỗ trợ ngoài giờ theo hợp đồng)</span>
              </span>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="eyebrow text-amber-soft">Dịch vụ</h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem]">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="underline-sweep text-mint/80 hover:text-paper-soft">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow text-amber-soft">Tài nguyên</h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem]">
                {RESOURCE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="underline-sweep text-mint/80 hover:text-paper-soft">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow text-amber-soft">Bản tin nhân sự</h3>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-mint/80">
                Tóm tắt văn bản mới, ngưỡng lương – thuế thay đổi và checklist việc phải làm
                cho phòng nhân sự, gửi miễn phí.
              </p>
              <NewsletterForm />
              <div className="mt-6 flex flex-wrap gap-2">
                {["BHXH 2027", "Thuế TNCN 5 bậc", "Lương tối thiểu vùng", "Nghỉ việc chế độ"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-paper-soft/20 px-2.5 py-1 text-[0.8rem] text-mint/70"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-paper-soft/15 py-8 text-[0.82rem] text-mint/70 md:grid-cols-2">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/ve-chung-toi" className="hover:text-paper-soft">Về chúng tôi</Link>
            <Link href="/lien-he" className="hover:text-paper-soft">Liên hệ</Link>
            <Link href="/tai-nguyen" className="hover:text-paper-soft">Bảo mật dữ liệu</Link>
            <Link href="/blog" className="hover:text-paper-soft">Blog</Link>
          </div>
          <p className="md:text-right">
            © {new Date().getFullYear()} Chị HR. Nội dung mang tính tham khảo,
            không thay thế tư vấn pháp lý chính thức.
          </p>
        </div>
      </div>
    </footer>
  );
}
