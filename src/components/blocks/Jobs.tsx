"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatDate, relativeDate, vndShort } from "@/lib/format";
import { EMAIL } from "@/lib/site";

type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  level: string;
  salaryMin: number;
  salaryMax: number;
  employmentType: string;
  summary: string;
  postedAt: string;
  closingAt: string;
};

export function JobBrowser({ jobs }: { jobs: Job[] }) {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const [loc, setLoc] = useState("");

  const depts = [...new Set(jobs.map((j) => j.department))];
  const locs = [...new Set(jobs.map((j) => j.location))];

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (!dept || j.department === dept) &&
        (!loc || j.location === loc) &&
        (!t || j.title.toLowerCase().includes(t) || j.summary.toLowerCase().includes(t)),
    );
  }, [q, dept, loc, jobs]);

  return (
    <div>
      <div className="grid gap-3 rounded-3xl border border-line bg-paper-soft p-4 shadow-card sm:grid-cols-[1.6fr_1fr_1fr]">
        <label className="flex items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-3">
          <Icon name="search" size={17} className="text-ink-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm theo tên vị trí, kỹ năng…"
            className="w-full bg-transparent text-[0.9rem] outline-none placeholder:text-ink-faint"
            aria-label="Tìm việc làm"
          />
        </label>
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          className="rounded-xl border border-line bg-paper px-4 py-3 text-[0.9rem] outline-none focus:border-forest"
          aria-label="Lọc theo bộ phận"
        >
          <option value="">Mọi bộ phận</option>
          {depts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <select
          value={loc}
          onChange={(e) => setLoc(e.target.value)}
          className="rounded-xl border border-line bg-paper px-4 py-3 text-[0.9rem] outline-none focus:border-forest"
          aria-label="Lọc theo địa điểm"
        >
          <option value="">Mọi địa điểm</option>
          {locs.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-[0.85rem] text-ink-faint">
        {filtered.length} vị trí đang mở · cập nhật {relativeDate(jobs[0]?.postedAt ?? new Date())}
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {filtered.map((j) => (
          <article
            key={j.slug}
            className="card-tilt flex h-full flex-col rounded-3xl border border-line bg-paper-soft p-6 shadow-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-[1.3rem] leading-snug text-ink">
                  <Link href={`/tuyen-dung/${j.slug}`} className="hover:text-forest">
                    {j.title}
                  </Link>
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] text-ink-faint">
                  <span className="flex items-center gap-1.5">
                    <Icon name="users" size={14} /> {j.department}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="pin" size={14} /> {j.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="clock" size={14} /> {j.employmentType}
                  </span>
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-mint/40 px-3 py-1.5 text-right">
                <span className="block text-[0.8rem] text-ink-faint">Mức lương</span>
                <span className="font-display text-[1.05rem] leading-none text-forest">
                  {vndShort(j.salaryMin)}–{vndShort(j.salaryMax)}
                </span>
              </span>
            </div>
            <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">{j.summary}</p>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <span className="text-[0.8rem] text-ink-faint">
                Hạn nộp {formatDate(j.closingAt)}
              </span>
              <Link
                href={`/tuyen-dung/${j.slug}`}
                className="link-arrow inline-flex items-center gap-2 rounded-full grad-brand px-4.5 py-2.5 text-[0.84rem] font-semibold text-paper-soft transition-colors hover:bg-ink"
              >
                Ứng tuyển <Icon name="arrow" size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length ? (
        <div className="mt-6 rounded-3xl border border-dashed border-line bg-paper-soft p-12 text-center">
          <Icon name="search" size={28} className="mx-auto text-ink-faint" />
          <p className="mt-3 font-semibold text-ink">Chưa có vị trí khớp bộ lọc</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setDept("");
              setLoc("");
            }}
            className="mt-4 rounded-full border border-forest/30 px-5 py-2.5 text-[0.85rem] font-semibold text-forest"
          >
            Xoá bộ lọc
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function ApplyForm({ jobTitle, jobSlug }: { jobTitle: string; jobSlug: string }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    experience: "",
    expectedSalary: "",
    note: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState<{ text: string; ref?: string } | null>(null);

  const field =
    "w-full rounded-xl border border-line bg-paper-soft px-3.5 py-3 text-[0.9rem] outline-none focus:border-forest focus:ring-4 focus:ring-forest/10";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Gửi hồ sơ thất bại");
      setState("done");
      setMsg({ text: data.message, ref: data.reference });
      setForm({ name: "", phone: "", email: "", experience: "", expectedSalary: "", note: "" });
    } catch (err) {
      setState("error");
      setMsg({ text: err instanceof Error ? err.message : "Có lỗi xảy ra" });
    }
  }

  if (state === "done" && msg) {
    return (
      <div className="rounded-3xl border border-forest/25 bg-mint/40 p-7 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full grad-brand text-paper-soft">
          <Icon name="check" size={28} />
        </span>
        <h3 className="font-display mt-4 text-2xl text-ink">Đã nhận hồ sơ ứng tuyển</h3>
        <p className="mx-auto mt-2 max-w-sm text-[0.9rem] text-ink-soft">{msg.text}</p>
        <p className="mt-4 inline-block rounded-full bg-paper-soft px-4 py-2 text-[0.85rem] font-semibold text-forest">
          Mã hồ sơ: {msg.ref}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-paper p-6 shadow-card">
      <h3 className="font-display text-[1.4rem] text-ink">Ứng tuyển: {jobTitle}</h3>
      <p className="mt-1.5 text-[0.85rem] text-ink-soft">
        Điền thông tin liên hệ và kinh nghiệm. CV có thể gửi bổ sung qua email {EMAIL}.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="eyebrow mb-1.5 block">Họ và tên *</label>
          <input className={field} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="eyebrow mb-1.5 block">Số điện thoại *</label>
          <input className={field} required inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className="eyebrow mb-1.5 block">Email *</label>
          <input className={field} type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="eyebrow mb-1.5 block">Mức lương mong muốn</label>
          <input
            className={field}
            type="number"
            placeholder="VND/tháng"
            value={form.expectedSalary}
            onChange={(e) => setForm({ ...form, expectedSalary: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="eyebrow mb-1.5 block">Số năm kinh nghiệm ở vị trí tương đương *</label>
          <select
            className={field}
            required
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
          >
            <option value="">Chọn</option>
            <option>Dưới 1 năm</option>
            <option>1–3 năm</option>
            <option>3–5 năm</option>
            <option>5–10 năm</option>
            <option>Trên 10 năm</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="eyebrow mb-1.5 block">Giới thiệu ngắn về bạn</label>
          <textarea
            rows={3}
            className={`${field} resize-none`}
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="Thành tích nổi bật, lý do muốn nghỉ việc cũ, thời điểm bắt đầu được…"
          />
        </div>
      </div>
      {state === "error" && msg ? (
        <p className="mt-4 rounded-xl bg-clay/10 px-4 py-3 text-[0.85rem] text-clay">{msg.text}</p>
      ) : null}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex items-center gap-2 rounded-full grad-brand px-6 py-3.5 text-[0.9rem] font-semibold text-paper-soft transition-all hover:-translate-y-0.5 disabled:opacity-60"
      >
        {state === "sending" ? "Đang gửi…" : "Nộp hồ sơ"}
        <Icon name="arrow" size={17} />
      </button>
    </form>
  );
}
