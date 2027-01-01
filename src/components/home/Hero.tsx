import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { employerRate, relativeDate, VND } from "@/lib/format";

type PostLite = { slug: string; title: string; publishedAt: string; category: { name: string } | null };

const panel = [
  { dept: "Khối sản xuất", people: 184, amount: 2_146_000_000, pct: 94 },
  { dept: "Khối kinh doanh", people: 62, amount: 1_082_000_000, pct: 78 },
  { dept: "Khối văn phòng", people: 41, amount: 686_000_000, pct: 62 },
  { dept: "Ca đêm thời vụ", people: 28, amount: 214_000_000, pct: 38 },
];

export default function Hero({ latest }: { latest: PostLite[] }) {
  const total = panel.reduce((s, p) => s + p.amount, 0);
  const people = panel.reduce((s, p) => s + p.people, 0);

  return (
    <section className="grain relative overflow-hidden border-b border-line">
      <div className="rule-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(207,217,255,.55), transparent 65%)" }}
      />
      <svg
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[1400px] -translate-x-1/2 opacity-[0.18]"
        viewBox="0 0 1400 800"
        aria-hidden="true"
      >
        <path d="M0 620 C 320 520, 520 760, 900 520 S 1280 300, 1400 380" stroke="var(--color-forest)" strokeWidth="1.5" fill="none" />
        <path d="M0 700 C 360 640, 640 820, 980 600 S 1300 420, 1400 470" stroke="var(--color-brass)" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-14 px-5 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.06fr_1fr] lg:pb-16 lg:pt-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-paper-soft px-3.5 py-1.5 text-[0.8rem] font-medium text-forest">
            <span className="pulse-dot h-2 w-2 rounded-full bg-jade" />
            Đang vận hành trên 382 bảng lương mỗi tháng
          </span>

          <h1 className="font-display mt-5 balanced text-[2.2rem] leading-[1.14] tracking-tight text-ink sm:text-[3.05rem] lg:text-[2.45rem] xl:text-[3.05rem]">
            <span className="mask-line">
              <span style={{ animationDelay: "60ms" }}>Phòng nhân sự của bạn,</span>
            </span>
            <span className="mask-line">
              <span style={{ animationDelay: "200ms" }} className="italic text-forest">
                chạy trơn tru như một
              </span>
            </span>
            <span className="mask-line">
              <span style={{ animationDelay: "340ms" }}>
                dây chuyền <span className="text-grad">đúng chuẩn</span>.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
            Chị HR cung cấp dịch vụ nhân sự trọn gói cho doanh nghiệp Việt: tính lương – bảo hiểm,
            hồ sơ quyết toán thuế TNCN, tư vấn tuân thủ luật lao động và số hoá hồ sơ. Kèm theo đó là
            bảng tin chính sách được cập nhật mỗi ngày để phòng nhân sự không bao giờ lỡ hạn.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/lien-he"
              className="group inline-flex items-center gap-2.5 rounded-full grad-brand px-6 py-4 text-[0.95rem] font-semibold text-paper-soft shadow-card transition-all hover:-translate-y-0.5 hover:bg-ink"
            >
              Đặt lịch tư vấn miễn phí
              <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/dich-vu"
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper-soft px-6 py-4 text-[0.95rem] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-forest hover:text-forest"
            >
              Xem 7 nhóm dịch vụ
            </Link>
            <Link
              href="/cong-cu/tinh-luong"
              className="link-arrow inline-flex items-center gap-2 px-2 text-[0.92rem] font-semibold text-forest"
            >
              Máy tính lương 2027 <Icon name="arrow" size={16} />
            </Link>
          </div>

          <dl className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t sm:gap-6 border-line pt-7">
            {[
              { k: "358", v: "doanh nghiệp đang dùng" },
              { k: "7 nhóm", v: "dịch vụ nhân sự trọn gói" },
              { k: "99,98%", v: "độ chính xác bảng lương" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-[1.35rem] leading-none text-ink sm:text-[1.65rem]">{s.k}</dt>
                <dd className="mt-1.5 text-[0.8rem] leading-snug text-ink-faint">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ------- payroll console ------- */}
        <div className="relative">
          <div className="float-soft relative z-10 -mb-2 hidden w-[290px] lg:-left-4 rounded-2xl border border-line bg-paper-soft p-4 shadow-lift sm:block">
            <p className="eyebrow">Kỳ đóng BHXH</p>
            <p className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-display text-2xl text-forest">01/2027</span>
              <span className="text-[0.8rem] text-ink-faint">· hạn 15/01</span>
            </p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-paper-deep">
              <div className="h-full w-[86%] rounded-full bg-jade" />
            </div>
            <p className="mt-2 text-[0.8rem] text-ink-soft">Đã đối chiếu 286/315 lao động</p>
          </div>

          <div className="relative overflow-hidden rounded-[1.8rem] border border-ink/12 grad-dark text-paper-soft shadow-lift">
            <div className="flex items-center justify-between border-b border-paper-soft/12 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-jade/20 text-jade">
                  <Icon name="payroll" size={17} />
                </span>
                <div>
                  <p className="text-[0.86rem] font-semibold">Mẫu vận hành bảng lương</p>
                  <p className="text-[0.8rem] text-mint/60">315 lao động · 4 khối phòng ban</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-jade/15 px-2.5 py-1 text-[0.8rem] font-semibold uppercase tracking-wider whitespace-nowrap text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-jade" /> Đã chốt
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 border-b border-paper-soft/12 px-5 py-3 text-[0.8rem] uppercase tracking-wider text-mint/65">
              <span className="col-span-2">Đơn vị</span>
              <span className="text-right">Số người</span>
              <span className="text-right">Quỹ lương</span>
            </div>

            <ul className="px-5 py-4">
              {panel.map((p, i) => (
                <li key={p.dept} className="flex items-center gap-3 py-2.5">
                  <div className="col-span-2 flex-1">
                    <p className="text-[0.86rem] font-medium">{p.dept}</p>
                    <div className="mt-1.5 flex h-6 w-full items-end gap-[3px]">
                      {Array.from({ length: 14 }).map((_, b) => (
                        <span
                          key={b}
                          className="bar-grow w-full rounded-sm"
                          style={{
                            height: `${Math.max(3, (b % 5) * 3 + (b < 8 ? p.pct / 8 : 2))}px`,
                            background: b * 7 < p.pct ? "var(--color-jade)" : "rgba(207,217,255,.22)",
                            animationDelay: `${i * 90 + b * 22}ms`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="w-14 shrink-0 text-right text-[0.82rem] tabular-nums text-mint/80">
                    {p.people}
                  </span>
                  <span className="w-24 shrink-0 text-right text-[0.82rem] font-semibold tabular-nums text-paper-soft">
                    {(p.amount / 1_000_000).toFixed(1)}tr
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-paper-soft/12 bg-paper-soft/5 px-5 py-4">
              <div>
                <p className="text-[0.8rem] uppercase tracking-wider text-mint/65">Tổng giải ngân</p>
                <p className="font-display whitespace-nowrap text-xl text-amber-soft sm:text-2xl">{VND(total)} đ</p>
              </div>
              <div className="text-right">
                <p className="text-[0.8rem] uppercase tracking-wider text-mint/65">Bảo hiểm + thuế</p>
                <p className="whitespace-nowrap text-[0.95rem] font-semibold">{VND(Math.round(total * employerRate(2027)))} đ</p>
              </div>
            </div>
          </div>

          {/* ------- news side card ------- */}
          <div className="mt-4 rounded-2xl border border-line bg-paper-soft p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="eyebrow flex items-center gap-2">
                <Icon name="doc" size={14} className="text-clay" /> Bảng tin nhân sự mới
              </p>
              <Link href="/blog" className="text-[0.8rem] font-semibold text-forest hover:underline">
                Xem tất cả
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {latest.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex items-start justify-between gap-3 text-[0.85rem] leading-snug"
                  >
                    <span className="text-ink transition-colors group-hover:text-forest">{p.title}</span>
                    <span className="shrink-0 text-[0.8rem] text-ink-faint">{relativeDate(p.publishedAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
