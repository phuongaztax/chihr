import Link from "next/link";
import { notFound } from "next/navigation";
import { JobBrowser } from "@/components/blocks/Jobs";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { getJobs } from "@/lib/repo";
import { jobsSeed } from "@/data/posts";
import { loadContent } from "@/lib/content";
import { JOBS_OPEN } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Việc làm nhân sự 2027 — C&B, tuyển dụng, pháp chế lao động",
  description:
    "Vị trí nhân sự đang tuyển tại mạng lưới khách hàng của Chị HR: Trưởng phòng HCNS, Chuyên viên C&B, IT Recruiter, Quan hệ lao động, HRBP.",
};

export default async function JobsPage() {
  if (!JOBS_OPEN) notFound();

  let jobs: any[] = [];
  try {
    jobs = await getJobs();
  } catch {
    jobs = [];
  }
  if (!jobs.length) {
    jobs = jobsSeed.map((j, i) => ({
      ...j,
      id: -(i + 1),
      postedAt: new Date(j.postedAt),
      closingAt: new Date(j.closingAt),
    }));
  }

  const { services } = await loadContent();
  const totalHeadcount = 34;

  return (
    <div>
      <section className="grain relative border-b border-line bg-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Tuyển dụng & việc làm</p>
            <h1 className="font-display mt-3 text-[2.4rem] leading-[1.06] text-ink sm:text-[3.1rem]">
              Vị trí nhân sự đang mở trong <em className="text-forest not-italic">mạng lưới khách hàng</em>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
              Chúng tôi giới thiệu ứng viên cho hơn 400 doanh nghiệp mỗi năm, đồng thời tuyển cho chính
              đội ngũ vận hành. Ứng tuyển một lần, hồ sơ của bạn được cân nhắc cho các vị trí tương thích
              trong mạng lưới.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.86rem] text-ink-soft">
              <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2">
                <Icon name="users" size={16} className="text-forest" /> {jobs.length} tin đang đăng
              </span>
              <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2">
                <Icon name="calendar" size={16} className="text-forest" /> {totalHeadcount} chỉ tiêu
              </span>
              <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2">
                <Icon name="spark" size={16} className="text-forest" /> Phản hồi trong 3 ngày làm việc
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-line grad-dark p-6 text-paper-soft shadow-lift">
            <p className="eyebrow text-amber-soft">Dành cho doanh nghiệp</p>
            <h2 className="font-display mt-2 text-[1.5rem] leading-snug">
              Bạn cần tuyển gấp thay vì đăng tin?
            </h2>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-mint/80">
              Gói RPO cam kết danh sách vòng phỏng vấn trong 15 ngày, bảo hành ứng viên 90 ngày. Chúng tôi
              đang tuyển cùng lúc cho nhà máy, chuỗi bán lẻ và công ty công nghệ.
            </p>
            <Link
              href="/dich-vu/dich-vu-tuyen-dung"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-[0.88rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
            >
              Xem dịch vụ tuyển dụng <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-6">
        <JobBrowser jobs={jobs as any} />
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <SectionHeading
          eyebrow="Quy trình ứng tuyển"
          title="Bạn sẽ gặp chúng tôi qua 4 vòng, trong 12 ngày"
        />
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {[
            { t: "Nộp hồ sơ", d: "Form 2 phút. Chúng tôi xác nhận qua email kèm mã hồ sơ." },
            { t: "Sàng lọc & trao đổi", d: "Gọi 20 phút với tuyển dụng viên để khớp kỳ vọng lương, ca làm." },
            { t: "Phỏng vấn chuyên môn", d: "Với quản lý trực tiếp của doanh nghiệp nhận việc, onsite hoặc online." },
            { t: "Offer & nhận việc", d: "Thương lượng gói đãi ngộ, hỗ trợ thủ tục nghỉ việc ở công ty cũ." },
          ].map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 80}>
              <div className="h-full rounded-2xl border border-line bg-paper-soft p-5">
                <span className="font-display text-[1.6rem] text-brass">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{s.t}</h3>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-ink-soft">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl border border-line bg-paper-deep/50 p-6">
          <p className="eyebrow">Vị trí doanh nghiệp thuê ngoài tuyển dụng</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/dich-vu/${s.slug}`}
                className="rounded-full border border-line bg-paper-soft px-4 py-2 text-[0.84rem] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
