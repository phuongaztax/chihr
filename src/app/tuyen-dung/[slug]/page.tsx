import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplyForm } from "@/components/blocks/Jobs";
import { Icon } from "@/components/ui/Icon";
import { getJobBySlug, getJobs } from "@/lib/repo";
import { jobsSeed } from "@/data/posts";
import { formatDate, VND } from "@/lib/format";
import { JOBS_OPEN } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!JOBS_OPEN) return { title: "Không tìm thấy trang" };
  const { slug } = await params;
  const job =
    (await getJobBySlug(slug).catch(() => null)) ?? jobsSeed.find((j) => j.slug === slug);
  if (!job) return { title: "Vị trí không tồn tại" };
  return { title: `Tuyển dụng: ${job.title}`, description: job.summary };
}

export default async function JobDetail({ params }: Props) {
  if (!JOBS_OPEN) notFound();
  const { slug } = await params;

  let job: any = null;
  try {
    job = await getJobBySlug(slug);
  } catch {
    job = null;
  }
  if (!job) {
    const seed = jobsSeed.find((j) => j.slug === slug);
    job = seed ? { ...seed, id: -1, postedAt: new Date(seed.postedAt), closingAt: new Date(seed.closingAt) } : null;
  }
  if (!job) notFound();

  let others: any[] = [];
  try {
    others = (await getJobs()).filter((j) => j.slug !== slug).slice(0, 3);
  } catch {
    others = [];
  }
  if (!others.length) {
    others = jobsSeed.filter((j) => j.slug !== slug).slice(0, 3).map((j) => ({ ...j, postedAt: new Date(j.postedAt) }));
  }

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line grad-deep text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
          <nav className="flex items-center gap-2 text-[0.82rem] text-mint/75">
            <Link href="/" className="hover:text-paper-soft">Trang chủ</Link> <span>/</span>
            <Link href="/tuyen-dung" className="hover:text-paper-soft">Tuyển dụng</Link> <span>/</span>
            <span className="text-amber-soft">{job.title}</span>
          </nav>
          <h1 className="font-display mt-4 text-[2.1rem] leading-tight sm:text-[2.7rem]">{job.title}</h1>
          <div className="mt-5 flex flex-wrap gap-3 text-[0.86rem]">
            {[
              { i: "users" as const, v: job.department },
              { i: "pin" as const, v: job.location },
              { i: "trend" as const, v: job.level },
              { i: "clock" as const, v: job.employmentType },
              { i: "payroll" as const, v: `${VND(job.salaryMin)} – ${VND(job.salaryMax)} đ/tháng` },
            ].map((b) => (
              <span key={b.v} className="flex items-center gap-2 rounded-full border border-paper-soft/25 bg-paper-soft/10 px-3.5 py-1.5">
                <Icon name={b.i} size={15} className="text-amber-soft" /> {b.v}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[1rem] leading-relaxed text-mint/85">{job.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.82rem] text-mint/70">
            <span>Đăng ngày {formatDate(job.postedAt)}</span>
            <span className="h-1 w-1 rounded-full bg-mint/40" />
            <span>Hạn nộp hồ sơ: {formatDate(job.closingAt)}</span>
            <a href="#ung-tuyen" className="ml-auto rounded-full bg-brass px-5 py-2.5 font-semibold text-paper-soft transition-transform hover:-translate-y-0.5">
              Ứng tuyển ngay
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          {[
            { t: "Mô tả công việc", items: job.responsibilities, icon: "doc" as const },
            { t: "Yêu cầu ứng viên", items: job.requirements, icon: "check" as const },
            { t: "Quyền lợi", items: job.perks, icon: "spark" as const },
          ].map((sec) => (
            <section key={sec.t} className="mb-10">
              <h2 className="font-display flex items-center gap-2.5 text-[1.6rem] text-ink">
                <Icon name={sec.icon} size={22} className="text-brass" /> {sec.t}
              </h2>
              <ul className="mt-5 space-y-3">
                {(sec.items ?? []).map((it: string) => (
                  <li key={it} className="flex gap-3 rounded-2xl border border-line bg-paper-soft px-5 py-3.5 text-[0.93rem] leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-jade" />
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="rounded-3xl border border-line bg-paper-deep/50 p-6">
            <h3 className="font-display text-[1.3rem] text-ink">Về Chị HR</h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">
              Chúng tôi vận hành dịch vụ nhân sự cho 358 doanh nghiệp từ năm 2011, với đội ngũ chuyên viên tại TP.HCM và mạng lưới cộng tác viên tại các khu chế xuất, khu công nghiệp phía Nam. Khi ứng tuyển qua Chị HR, bạn được tư vấn cả vị trí nội
              bộ lẫn vị trí do khách hàng của chúng tôi tuyển — một lần nộp, nhiều cơ hội.
            </p>
            <Link href="/ve-chung-toi" className="link-arrow mt-4 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest">
              Tìm hiểu về chúng tôi <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>

        <aside id="ung-tuyen" className="scroll-mt-28">
          <div className="lg:sticky lg:top-28">
            <ApplyForm jobTitle={job.title} jobSlug={job.slug} />
          </div>
        </aside>
      </div>

      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <h2 className="font-display text-[1.7rem] text-ink">Vị trí tương tự</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {others.map((j: any) => (
            <Link
              key={j.slug}
              href={`/tuyen-dung/${j.slug}`}
              className="card-tilt rounded-2xl border border-line bg-paper-soft p-5"
            >
              <p className="eyebrow">{j.department}</p>
              <h3 className="mt-2 font-semibold leading-snug text-ink">{j.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-[0.82rem] text-ink-faint">
                <Icon name="pin" size={14} /> {j.location} · {VND(j.salaryMax)} đ
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
