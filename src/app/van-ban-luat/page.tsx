import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/home/Sections";
import { loadContent } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { NHOM_VAN_BAN, vanBanLuat, type VanBanLuat } from "@/data/van-ban-luat";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Văn bản luật lao động, bảo hiểm, thuế TNCN – tải bản chính thức",
  description:
    "Danh mục luật, nghị định, thông tư về lao động, BHXH, bảo hiểm thất nghiệp, thuế TNCN và dữ liệu cá nhân. Có ngày hiệu lực, liên kết nguồn nhà nước và bản PDF tải về.",
};

const daHieuLuc = (v: VanBanLuat) => new Date(`${v.hieuLuc}T00:00:00+07:00`).getTime() <= Date.now();

export default async function LegalDocsPage() {
  const { posts, services } = await loadContent();
  const baiLienQuan = (id: string) =>
    (posts as { slug: string; title: string; content: string }[]).filter((p) =>
      p.content.includes(`/van-ban-luat#${id})`),
    );

  return (
    <div>
      <section className="grain relative border-b border-line grad-deep text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
          <p className="eyebrow text-amber-soft">Nguồn trích dẫn</p>
          <h1 className="font-display mt-3 max-w-3xl text-[2.2rem] leading-tight sm:text-[3.1rem]">
            Văn bản luật về lao động, bảo hiểm và thuế
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-mint/85">
            {vanBanLuat.length} văn bản về lao động, bảo hiểm, thuế TNCN và dữ liệu cá nhân. Mọi liên kết
            đều dẫn tới trang của cơ quan nhà nước, tải về miễn phí.
          </p>
          <nav aria-label="Nhóm văn bản" className="mt-7 flex flex-wrap gap-2.5">
            {NHOM_VAN_BAN.map((n) => (
              <a
                key={n.key}
                href={`#nhom-${n.key}`}
                className="rounded-full border border-paper-soft/25 bg-ink/20 px-4 py-2 text-[0.88rem] font-medium text-paper-soft transition-colors hover:bg-paper-soft/15"
              >
                {n.label} ({vanBanLuat.filter((v) => v.nhom === n.key).length})
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 pb-6 sm:px-6">
        {NHOM_VAN_BAN.map((n) => (
          <section key={n.key} id={`nhom-${n.key}`} className="scroll-mt-28 pt-14">
            <h2 className="font-display text-[1.7rem] text-ink">{n.label}</h2>
            <p className="mt-1.5 text-[0.92rem] text-ink-soft">{n.note}</p>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {vanBanLuat
                .filter((v) => v.nhom === n.key)
                .map((v) => {
                  const bai = baiLienQuan(v.id);
                  return (
                    <article
                      key={v.id}
                      id={v.id}
                      className="flex min-w-0 scroll-mt-28 flex-col rounded-3xl border border-line bg-paper-soft p-6 shadow-card target:border-forest target:ring-2 target:ring-forest/30"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="rounded-full bg-forest/10 px-3 py-1 text-[0.82rem] font-semibold text-forest">
                          {v.soHieu}
                        </span>
                        {daHieuLuc(v) ? null : (
                          <span className="rounded-full bg-brass/15 px-3 py-1 text-[0.82rem] font-semibold text-brass">
                            Chưa có hiệu lực
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3.5 text-[1.08rem] font-semibold leading-snug text-ink">{v.ten}</h3>
                      <p className="mt-2 text-[0.84rem] text-ink-faint">
                        Ban hành {formatDate(`${v.banHanh}T00:00:00+07:00`)} · Hiệu lực từ{" "}
                        {formatDate(`${v.hieuLuc}T00:00:00+07:00`)}
                      </p>
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">{v.dungDe}</p>
                      {v.ghiChu ? (
                        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                          <strong className="text-ink">Lưu ý:</strong> {v.ghiChu}
                        </p>
                      ) : null}

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {v.tai.map((t, i) => (
                          <a
                            key={t.url}
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.nhan}: ${v.tenGoi}`}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.86rem] font-semibold transition-transform hover:-translate-y-0.5 ${
                              i === 0
                                ? "grad-brand text-paper-soft"
                                : "border border-forest/30 bg-paper-soft text-forest"
                            }`}
                          >
                            {t.nhan}
                            <Icon name="arrow" size={15} className="rotate-90" />
                          </a>
                        ))}
                        <a
                          href={v.trang}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Trang nguồn: ${v.tenGoi}`}
                          className="inline-flex items-center px-2 py-2.5 text-[0.86rem] font-semibold text-forest hover:underline"
                        >
                          Trang nguồn
                        </a>
                      </div>

                      {bai.length ? (
                        <details className="mt-5 border-t border-line pt-4">
                          <summary className="cursor-pointer text-[0.86rem] font-semibold text-ink hover:text-forest">
                            Bài viết có trích dẫn ({bai.length})
                          </summary>
                          <ul className="mt-2 space-y-1.5 text-[0.88rem] leading-snug">
                            {bai.map((p) => (
                              <li key={p.slug}>
                                <Link href={`/blog/${p.slug}`} className="text-ink-soft hover:text-forest hover:underline">
                                  {p.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : null}
                    </article>
                  );
                })}
            </div>
          </section>
        ))}

        <div className="mb-12 mt-12 rounded-3xl border border-line bg-paper-deep/50 p-6 text-[0.9rem] leading-relaxed text-ink-soft sm:p-8">
          <h2 className="font-semibold text-ink">Về nguồn và cách dùng</h2>
          <ul className="mt-3 space-y-2">
            <li>
              Văn bản lấy từ Hệ thống văn bản của Chính phủ (vanban.chinhphu.vn), Công báo điện tử
              (congbao.chinhphu.vn), Bộ Nội vụ và cổng Bảo hiểm xã hội Việt Nam.
            </li>
            <li>
              “Tải PDF” là bản có chữ ký số, một số là bản chụp nên không tìm chữ được. Nếu có “Bản chữ
              (Công báo)”, hãy dùng bản đó để tìm kiếm và sao chép.
            </li>
            <li>
              Liên kết được kiểm tra lần gần nhất ngày 02/01/2027. Văn bản có thể được sửa đổi sau ngày
              này, hãy xem trang nguồn trước khi áp dụng.
            </li>
          </ul>
        </div>
      </div>

      <CtaBand services={(services as any[]).map((s) => ({ slug: s.slug, title: s.title }))} source="van-ban-luat" />
    </div>
  );
}
