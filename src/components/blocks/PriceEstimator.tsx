"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { VND } from "@/lib/format";

const MODULES = [
  { key: "payroll", label: "Tính lương & phiếu lương", per: 7000, base: 1_800_000 },
  { key: "bhxh", label: "Kê khai BHXH, BHYT, BHTN", per: 4500, base: 1_200_000 },
  { key: "tax", label: "Kê khai & quyết toán thuế TNCN", per: 3000, base: 900_000 },
  { key: "recruit", label: "Tuyển dụng (5 vị trí/năm)", per: 6000, base: 2_500_000 },
  { key: "legal", label: "Pháp lý & nội quy lao động", per: 2500, base: 1_500_000 },
  { key: "hris", label: "HRIS & số hoá hồ sơ", per: 2000, base: 1_000_000 },
];

const TIERS = [
  { max: 20, factor: 1.35, label: "1–20" },
  { max: 60, factor: 1.15, label: "21–60" },
  { max: 150, factor: 1, label: "61–150" },
  { max: 300, factor: 0.9, label: "151–300" },
  { max: 1000, factor: 0.82, label: "301–1.000" },
];

export default function PriceEstimator() {
  const [headcount, setHeadcount] = useState(60);
  const [picked, setPicked] = useState<string[]>(["payroll", "bhxh", "tax"]);
  const [annual, setAnnual] = useState(true);

  const tier = TIERS.find((t) => headcount <= t.max) ?? TIERS[TIERS.length - 1];

  const { total, lines } = useMemo(() => {
    const chosen = MODULES.filter((m) => picked.includes(m.key));
    const lines = chosen.map((m) => ({
      label: m.label,
      value: Math.round((m.base + m.per * headcount) * tier.factor),
    }));
    return { lines, total: lines.reduce((s, l) => s + l.value, 0) };
  }, [picked, headcount, tier]);

  const discount = annual ? Math.round(total * 0.1) : 0;
  const perHead = headcount ? Math.round((total - discount) / headcount) : 0;

  const toggle = (key: string) =>
    setPicked((p) => (p.includes(key) ? p.filter((x) => x !== key) : [...p, key]));

  return (
    <div className="grid gap-8 rounded-3xl border border-line bg-paper-soft p-6 shadow-card lg:grid-cols-[1.15fr_1fr] sm:p-9">
      <div>
        <div className="flex items-end justify-between">
          <label className="eyebrow" htmlFor="pe-hc">Số lao động</label>
          <span className="font-display text-[2rem] leading-none text-forest">{headcount}</span>
        </div>
        <input
          id="pe-hc"
          type="range"
          min={5}
          max={600}
          step={5}
          value={headcount}
          onChange={(e) => setHeadcount(Number(e.target.value))}
          className="mt-3 w-full accent-forest"
        />
        <div className="mt-1 flex justify-between text-[0.8rem] text-ink-faint">
          {TIERS.map((t) => (
            <span key={t.label} className={tier.label === t.label ? "font-semibold text-brass" : ""}>
              {t.label}
            </span>
          ))}
        </div>

        <p className="eyebrow mt-7">Hạng mục sử dụng</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {MODULES.map((m) => {
            const on = picked.includes(m.key);
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => toggle(m.key)}
                aria-pressed={on}
                className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all ${
                  on
                    ? "border-forest bg-mint/40 shadow-card"
                    : "border-line bg-paper hover:border-forest/40"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    on ? "border-forest grad-brand text-paper-soft" : "border-line"
                  }`}
                >
                  {on ? <Icon name="check" size={13} /> : null}
                </span>
                <span className="text-[0.86rem] font-medium leading-snug text-ink">{m.label}</span>
              </button>
            );
          })}
        </div>

        <label className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
          <input
            type="checkbox"
            checked={annual}
            onChange={(e) => setAnnual(e.target.checked)}
            className="h-4 w-4 accent-forest"
          />
          <span className="text-[0.86rem] text-ink">
            Thanh toán theo năm — giảm 10% và miễn phí thiết lập ban đầu
          </span>
        </label>
      </div>

      <div className="rounded-2xl grad-dark p-6 text-paper-soft">
        <p className="eyebrow text-amber-soft">Dự toán hằng tháng</p>
        <p className="font-display mt-1.5 text-[2.5rem] leading-none text-amber-soft">
          {VND(Math.max(0, total - discount))}
          <span className="ml-1 text-[1rem] font-normal text-mint/70">đ/tháng</span>
        </p>
        <p className="mt-2 text-[0.82rem] text-mint/70">
          Tương đương {VND(perHead)}đ cho mỗi lao động mỗi tháng
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-paper-soft/15 pt-4 text-[0.86rem]">
          {lines.length ? (
            lines.map((l) => (
              <li key={l.label} className="flex items-start justify-between gap-4">
                <span className="text-mint/80">{l.label}</span>
                <span className="shrink-0 font-semibold tabular-nums">{VND(l.value)}</span>
              </li>
            ))
          ) : (
            <li className="text-mint/60">Chọn ít nhất một hạng mục để xem dự toán.</li>
          )}
          {discount ? (
            <li className="flex justify-between gap-4 border-t border-paper-soft/15 pt-2.5 text-mint">
              <span>Ưu đãi thanh toán năm</span>
              <span className="font-semibold">−{VND(discount)}</span>
            </li>
          ) : null}
        </ul>

        <div className="mt-6 rounded-xl bg-paper-soft/8 p-4 text-[0.8rem] leading-relaxed text-mint/75">
          So sánh nhanh: một chuyên viên lương nội bộ toàn thời gian tiêu tốn khoảng
          <strong className="text-paper-soft"> 32–40 triệu/tháng</strong> chưa gồm BHXH, phần mềm và chi
          phí tuyển dụng. Dự toán trên đã bao gồm cả ba lớp kiểm soát chất lượng.
        </div>

        <a
          href="/lien-he"
          className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brass px-5 py-3.5 text-[0.9rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
        >
          Nhận báo giá chính thức <Icon name="arrow" size={16} />
        </a>
        <p className="mt-3 text-center text-[0.8rem] text-mint/65">
          Con số mang tính tham khảo, báo giá chốt sau buổi khảo sát hiện trạng.
        </p>
      </div>
    </div>
  );
}
