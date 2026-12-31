"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { PHONE, PHONE_HREF } from "@/lib/site";

const HEADCOUNT = ["1–20", "21–50", "51–120", "121–300", "Trên 300"];

export default function ConsultForm({
  serviceSlug = "",
  source = "trang-chu",
  compact = false,
  serviceOptions = [],
  title = "Đặt lịch tư vấn miễn phí",
  note = "Miễn phí 60 phút khảo sát hiện trạng. Không cần hợp đồng trước.",
}: {
  serviceSlug?: string;
  source?: string;
  compact?: boolean;
  serviceOptions?: { slug: string; title: string }[];
  title?: string;
  note?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    headcount: HEADCOUNT[1],
    serviceSlug,
    message: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState<{ message: string; reference?: string } | null>(null);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (state === "error") setState("idle");
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setFeedback(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState("error");
        setFeedback({ message: data?.error ?? "Gửi thất bại, vui lòng thử lại." });
        return;
      }
      setState("done");
      setFeedback({ message: data.message, reference: data.reference });
      setForm({
        name: "",
        phone: "",
        email: "",
        company: "",
        headcount: HEADCOUNT[1],
        serviceSlug,
        message: "",
      });
    } catch {
      setState("error");
      setFeedback({ message: `Máy chủ chưa phản hồi. Bạn thử lại sau ít phút hoặc gọi ${PHONE}.` });
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-paper-soft px-3.5 py-3 text-[0.9rem] text-ink outline-none transition-all placeholder:text-ink-faint focus:border-forest focus:ring-4 focus:ring-forest/10";
  const label = "mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-ink-faint";

  if (state === "done" && feedback) {
    return (
      <div className="rounded-3xl border border-forest/25 bg-mint/40 p-7 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full grad-brand text-paper-soft">
          <Icon name="check" size={30} />
        </span>
        <h3 className="font-display mt-4 text-2xl text-ink">Đã nhận yêu cầu của bạn</h3>
        <p className="mx-auto mt-3 max-w-sm text-[0.92rem] leading-relaxed text-ink-soft">
          {feedback.message}
        </p>
        <p className="mt-4 inline-block rounded-full bg-paper-soft px-4 py-2 text-[0.85rem] font-semibold tracking-wide text-forest">
          Mã yêu cầu: {feedback.reference}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3 text-[0.85rem]">
          <a href={PHONE_HREF} className="font-semibold text-forest hover:underline">
            Cần gấp? Gọi {PHONE}
          </a>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="text-ink-soft underline-offset-4 hover:underline"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`rounded-3xl border border-line bg-paper shadow-card ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.5rem] leading-tight text-ink">{title}</h3>
          <p className="mt-1.5 text-[0.85rem] text-ink-soft">{note}</p>
        </div>
        <Icon name="calendar" size={26} className="mt-1 shrink-0 text-brass" />
      </div>

      <div className={`mt-6 grid gap-4 ${compact ? "[&>*]:col-span-1!" : "sm:grid-cols-2"}`}>
        <div>
          <label className={label} htmlFor="lf-name">Họ và tên *</label>
          <input id="lf-name" className={field} value={form.name} onChange={set("name")} placeholder="Nguyễn Văn A" required />
        </div>
        <div>
          <label className={label} htmlFor="lf-phone">Số điện thoại *</label>
          <input id="lf-phone" className={field} value={form.phone} onChange={set("phone")} placeholder="09xx xxx xxx" inputMode="tel" required />
        </div>
        <div>
          <label className={label} htmlFor="lf-email">Email công việc *</label>
          <input id="lf-email" type="email" className={field} value={form.email} onChange={set("email")} placeholder="a@congty.vn" required />
        </div>
        <div>
          <label className={label} htmlFor="lf-company">Tên doanh nghiệp</label>
          <input id="lf-company" className={field} value={form.company} onChange={set("company")} placeholder="Công ty TNHH ..." />
        </div>
        <div>
          <label className={label} htmlFor="lf-head">Quy mô nhân sự</label>
          <select id="lf-head" className={field} value={form.headcount} onChange={set("headcount")}>
            {HEADCOUNT.map((h) => (
              <option key={h}>{h} lao động</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="lf-service">Dịch vụ quan tâm</label>
          <select id="lf-service" className={field} value={form.serviceSlug} onChange={set("serviceSlug")}>
            <option value="">Chưa xác định / cần tư vấn</option>
            {serviceOptions.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="lf-msg">Vấn đề bạn đang gặp</label>
          <textarea
            id="lf-msg"
            rows={compact ? 2 : 3}
            className={`${field} resize-none`}
            value={form.message}
            onChange={set("message")}
            placeholder="Ví dụ: kỳ lương tháng 12 bị chậm 3 ngày, muốn thuê ngoài toàn bộ payroll và kê khai BHXH..."
          />
        </div>
      </div>

      {feedback && state === "error" ? (
        <p className="mt-4 rounded-xl bg-clay/10 px-4 py-3 text-[0.85rem] text-clay">{feedback.message}</p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex items-center gap-2 rounded-full grad-brand px-6 py-3.5 text-[0.92rem] font-semibold text-paper-soft shadow-card transition-all hover:-translate-y-0.5 hover:bg-ink disabled:opacity-60"
        >
          {state === "sending" ? "Đang gửi…" : "Gửi yêu cầu tư vấn"}
          {state !== "sending" ? <Icon name="arrow" size={18} /> : null}
        </button>
        <p className="text-[0.8rem] leading-snug text-ink-faint">
          Bằng việc gửi form, bạn đồng ý để Chị HR liên hệ lại. Chúng tôi không chia sẻ dữ liệu
          cho bên thứ ba.
        </p>
      </div>
    </form>
  );
}
