"use client";

import { useMemo, useState } from "react";
import {
  BENEFIT_DEPENDENT,
  BENEFIT_SELF,
  MIN_WAGE,
  VND,
  calcPayroll,
  calcSeverance,
} from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

const REGIONS = [
  { key: 1, label: "Vùng I", note: "Tra theo xã, phường tại Phụ lục Nghị định 399/2026" },
  { key: 2, label: "Vùng II", note: "Tra theo xã, phường tại Phụ lục Nghị định 399/2026" },
  { key: 3, label: "Vùng III", note: "Tra theo xã, phường tại Phụ lục Nghị định 399/2026" },
  { key: 4, label: "Vùng IV", note: "Tra theo xã, phường tại Phụ lục Nghị định 399/2026" },
] as const;

const PRESETS = [
  { label: "Nhân viên 12 triệu", gross: 12_000_000, allow: 0, dep: 0, region: 1 },
  { label: "Chuyên viên 20 triệu", gross: 20_000_000, allow: 1_000_000, dep: 1, region: 1 },
  { label: "Quản lý 45 triệu", gross: 45_000_000, allow: 3_000_000, dep: 2, region: 2 },
  { label: "Công nhân 6,5 triệu", gross: 6_500_000, allow: 500_000, dep: 2, region: 3 },
];

/** Biểu thuế cũ 7 bậc (áp dụng đến kỳ tính thuế 2025) — dùng để so sánh */
function legacyTax(taxable: number) {
  const b = [
    { l: 5_000_000, r: 0.05, d: 0 },
    { l: 10_000_000, r: 0.1, d: 250_000 },
    { l: 18_000_000, r: 0.15, d: 750_000 },
    { l: 32_000_000, r: 0.2, d: 1_650_000 },
    { l: 52_000_000, r: 0.25, d: 3_250_000 },
    { l: 80_000_000, r: 0.3, d: 5_850_000 },
    { l: Infinity, r: 0.35, d: 9_850_000 },
  ];
  if (taxable <= 0) return 0;
  const k = b.find((x) => taxable <= x.l)!;
  return Math.max(0, taxable * k.r - k.d);
}

export function SalaryCalculator() {
  const [gross, setGross] = useState(25_000_000);
  const [allow, setAllow] = useState(1_000_000);
  const [exempt, setExempt] = useState(730_000);
  const [dep, setDep] = useState(1);
  const [region, setRegion] = useState<1 | 2 | 3 | 4>(1);
  const [year, setYear] = useState<2026 | 2027>(2027);

  const r = useMemo(
    () => calcPayroll({ gross, allowances: allow, taxExempt: exempt, dependents: dep, region, year }),
    [gross, allow, exempt, dep, region, year],
  );

  const legacy = useMemo(() => {
    const income = gross + allow;
    const empIns = income * 0.105;
    const taxableOld = Math.max(0, income - empIns - 11_000_000 - dep * 4_400_000 - exempt);
    return { tax: legacyTax(taxableOld), taxable: taxableOld };
  }, [gross, allow, exempt, dep]);

  const total = gross + allow || 1;
  const segs = [
    { label: "Lương thực nhận", value: r.net, color: "var(--color-jade)" },
    { label: "Bảo hiểm NLĐ (10,5%)", value: r.employeeInsurance, color: "var(--color-mint)" },
    { label: "Thuế TNCN", value: r.pit, color: "var(--color-brass)" },
  ];

  const savings = legacy.tax - r.pit;

  return (
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {/* ---------- inputs ---------- */}
      <div className="rounded-3xl border border-line bg-paper p-6 shadow-card">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl text-ink">Thông số đầu vào</h3>
          <div className="flex rounded-full border border-line bg-paper-soft p-1">
            {([2026, 2027] as const).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`rounded-full px-3.5 py-1.5 text-[0.8rem] font-semibold transition-colors ${
                  year === y ? "grad-brand text-paper-soft" : "text-ink-soft hover:text-ink"
                }`}
              >
                Kỳ {y}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <label className="eyebrow block">Vùng lương tối thiểu</label>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {REGIONS.map((rg) => (
              <button
                key={rg.key}
                type="button"
                onClick={() => setRegion(rg.key)}
                title={rg.note}
                className={`rounded-xl border px-2 py-2.5 text-center transition-all ${
                  region === rg.key
                    ? "border-forest bg-forest/10 text-forest shadow-inner"
                    : "border-line bg-paper-soft text-ink-soft hover:border-forest/40"
                }`}
              >
                <span className="block text-[0.85rem] font-semibold">{rg.label}</span>
                <span className="block text-[0.8rem] leading-tight">
                  {VND(MIN_WAGE[year][rg.key - 1] / 1000)}k
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-end justify-between gap-3">
            <label className="eyebrow" htmlFor="sc-gross">Tổng thu nhập tính thuế (gross)</label>
            <span className="font-display whitespace-nowrap text-2xl text-forest">{VND(gross)} đ</span>
          </div>
          <input
            id="sc-gross"
            type="range"
            min={3_000_000}
            max={120_000_000}
            step={500_000}
            value={Math.min(gross, 120_000_000)}
            onChange={(e) => setGross(Number(e.target.value))}
            className="mt-3 w-full accent-forest"
          />
          <input
            type="number"
            value={gross}
            onChange={(e) => setGross(Math.max(0, Number(e.target.value)))}
            className="mt-2 w-full rounded-xl border border-line bg-paper-soft px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-forest"
            aria-label="Nhập lương gross"
          />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="eyebrow block">Phụ cấp chịu BHXH</label>
            <input
              type="number"
              value={allow}
              onChange={(e) => setAllow(Math.max(0, Number(e.target.value)))}
              className="mt-2 w-full rounded-xl border border-line bg-paper-soft px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-forest"
            />
          </div>
          <div>
            <label className="eyebrow block">Khoản miễn thuế (ăn trưa, CTC…)</label>
            <input
              type="number"
              value={exempt}
              onChange={(e) => setExempt(Math.max(0, Number(e.target.value)))}
              className="mt-2 w-full rounded-xl border border-line bg-paper-soft px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-forest"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="eyebrow block">Người phụ thuộc đã đăng ký MST</label>
          <div className="mt-2.5 flex items-center gap-3">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDep(n)}
                className={`h-10 w-10 rounded-full border text-[0.9rem] font-semibold transition-all ${
                  dep === n
                    ? "border-brass bg-brass text-paper-soft"
                    : "border-line bg-paper-soft text-ink-soft hover:border-brass/60"
                }`}
              >
                {n}
              </button>
            ))}
            <span className="ml-auto text-[0.8rem] text-ink-faint">
              −{VND(BENEFIT_SELF + dep * BENEFIT_DEPENDENT)}đ
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-4">
          <p className="eyebrow">Tình huống nhanh</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setGross(p.gross);
                  setAllow(p.allow);
                  setDep(p.dep);
                  setRegion(p.region as 1);
                }}
                className="rounded-full border border-line bg-paper-soft px-3.5 py-2 text-[0.8rem] text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- result ---------- */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-3xl border border-forest/20 grad-dark text-paper-soft shadow-lift">
          <div className="grain relative px-7 pb-7 pt-6">
            <p className="eyebrow text-amber-soft">Thu nhập thực nhận mỗi tháng</p>
            <p className="font-display mt-1.5 text-[2.7rem] leading-none text-paper-soft sm:text-[3.2rem]">
              {VND(r.net)}
              <span className="ml-1.5 text-[1.1rem] font-normal text-mint/70">đ</span>
            </p>

            <div className="mt-6 flex h-3.5 w-full overflow-hidden rounded-full bg-paper-soft/10">
              {segs.map((s) => (
                <span
                  key={s.label}
                  title={`${s.label}: ${VND(s.value)}đ`}
                  style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
                  className="h-full transition-all duration-700"
                />
              ))}
            </div>

            <dl className="mt-5 space-y-2.5 text-[0.9rem]">
              {[
                ["Bảo hiểm bắt buộc (10,5%)", -r.employeeInsurance, `BHXH 8% · BHYT 1,5% · BHTN 1%`],
                ["Thuế TNCN tạm nộp", -r.pit, `Thu nhập tính thuế ${VND(r.taxableIncome)}đ`],
                ["Chi phí doanh nghiệp gánh thêm", r.employerInsurance, year === 2027 ? "BHXH 17,3% · BHYT 3% · BHTN 1% (từ 01/02/2027)" : "BHXH 17,5% · BHYT 3% · BHTN 1%"],
                ["Tổng chi phí lao động/tháng", r.totalEmployerCost, "Gross + phụ cấp + bảo hiểm DN"],
              ].map(([label, value, sub]) => (
                <div key={label as string} className="flex items-start justify-between gap-4 border-b border-paper-soft/10 pb-2.5">
                  <dt>
                    <span className="block text-mint/85">{label}</span>
                    <span className="block text-[0.8rem] text-mint/65">{sub}</span>
                  </dt>
                  <dd
                    className={`shrink-0 font-semibold tabular-nums ${
                      (value as number) < 0 ? "text-amber-soft" : "text-paper-soft"
                    }`}
                  >
                    {(value as number) < 0 ? "−" : ""}
                    {VND(Math.abs(value as number))}đ
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-paper-soft/8 p-4">
                <p className="text-[0.8rem] uppercase tracking-wider text-mint/60">Thuế suất hiệu dụng</p>
                <p className="font-display mt-1 text-2xl text-amber-soft">{r.effectiveRate.toFixed(1)}%</p>
              </div>
              <div className="rounded-2xl bg-paper-soft/8 p-4">
                <p className="text-[0.8rem] uppercase tracking-wider text-mint/60">
                  So với biểu 7 bậc cũ
                </p>
                <p className="font-display mt-1 text-2xl text-mint">
                  {savings > 0 ? "−" : "+"}
                  {VND(Math.abs(Math.round(savings)))}đ
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-paper-soft/12 px-7 py-5 text-[0.8rem] leading-relaxed text-mint/70">
            Áp dụng biểu thuế lũy tiến 5 bậc và mức giảm trừ gia cảnh theo Nghị quyết 110/2025/UBTVQH15
            (bản thân {VND(BENEFIT_SELF)}đ, người phụ thuộc {VND(BENEFIT_DEPENDENT)}đ). Trần BHXH = 20 lần
            mức tham chiếu ({VND(r.bhxhCeiling)}đ); trần BHTN = 20 lần lương tối thiểu vùng
            ({VND(r.bhtnCeiling)}đ).
            {year === 2027
              ? " Riêng tháng 01/2027, doanh nghiệp đóng BHXH 17,5%; từ 01/02/2027 còn 17,3% theo Nghị định 424/2026/NĐ-CP."
              : null}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-paper-deep/50 p-4 text-[0.84rem] leading-relaxed text-ink-soft">
          <Icon name="shield" size={20} className="mt-0.5 shrink-0 text-forest" />
          <p>
            Kết quả mang tính tham khảo cho mục đích lập kế hoạch lương. Số liệu chính thức phụ thuộc
            quy chế phúc lợi, các khoản miễn/giảm thuế và thời điểm chi trả. Đội payroll của Chị HR
            sẽ đối chiếu miễn phí với bảng lương thực tế của bạn trong 1 kỳ.
          </p>
        </div>
      </div>
    </div>
  );
}

export function InsuranceCalculator() {
  const [yearsOld, setYearsOld] = useState(4); // trước 2014
  const [yearsNew, setYearsNew] = useState(9); // từ 2014
  const [avgSalary, setAvgSalary] = useState(14_000_000);
  const [workingYears, setWorkingYears] = useState(13);
  const [bhtnTotal, setBhtnTotal] = useState(144); // tổng tháng đã đóng BHTN khi làm tại doanh nghiệp
  const [insuranceMonths, setInsuranceMonths] = useState(96); // tháng đóng BHTN chưa hưởng

  const lumpSum = yearsOld * 1.5 * avgSalary + yearsNew * 2 * avgSalary;
  const severance = calcSeverance(workingYears * 12, bhtnTotal, avgSalary);
  // Đóng đủ 12–36 tháng hưởng 3 tháng, sau đó cứ thêm 12 tháng hưởng thêm 1 tháng, tối đa 12.
  const unemploymentMonths =
    insuranceMonths < 12 ? 0 : Math.min(12, Math.max(3, Math.floor(insuranceMonths / 12)));
  const monthlyUnemployment = Math.min(avgSalary * 0.6, 5 * MIN_WAGE[2027][0]);

  const rows = [
    {
      title: "Trợ cấp BHXH một lần",
      value: lumpSum,
      formula: `${yearsOld} năm trước 2014 × 1,5 + ${yearsNew} năm từ 2014 × 2,0 tháng mức bình quân`,
      note: "Áp dụng khi đã đóng BHXH trước 01/7/2025, nghỉ tham gia đủ 12 tháng và đóng chưa đủ 20 năm (Điều 70 Luật BHXH 2024). Các trường hợp khác có điều kiện riêng.",
    },
    {
      title: "Trợ cấp thôi việc",
      value: severance.amount,
      formula: `0,5 tháng lương × ${String(severance.years).replace(".", ",")} năm (${workingYears * 12} tháng làm việc − ${bhtnTotal} tháng đóng BHTN)`,
      note: "Doanh nghiệp trả cho người làm việc từ đủ 12 tháng. Thời gian đã đóng BHTN không được tính; đã đóng đủ suốt quá trình làm việc thì bằng 0.",
    },
    {
      title: "Trợ cấp thất nghiệp (hằng tháng)",
      value: monthlyUnemployment,
      formula: `60% bình quân 6 tháng đóng gần nhất · hưởng ${unemploymentMonths} tháng`,
      note: "Tối đa 5 lần mức lương tối thiểu vùng. Nộp hồ sơ trong 3 tháng kể từ ngày nghỉ việc.",
    },
  ];

  const inputs = [
    { label: "Số năm đóng BHXH trước 2014", value: yearsOld, set: setYearsOld, max: 30, unit: "năm" },
    { label: "Số năm đóng BHXH từ 2014", value: yearsNew, set: setYearsNew, max: 40, unit: "năm" },
    { label: "Số năm làm việc tại doanh nghiệp", value: workingYears, set: setWorkingYears, max: 45, unit: "năm" },
    { label: "Tổng số tháng đã đóng BHTN tại doanh nghiệp", value: bhtnTotal, set: setBhtnTotal, max: 540, unit: "tháng" },
    { label: "Tháng đóng BHTN chưa hưởng", value: insuranceMonths, set: setInsuranceMonths, max: 144, unit: "tháng" },
  ];

  return (
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="rounded-3xl border border-line bg-paper p-6 shadow-card">
        <h3 className="font-display text-xl text-ink">Quá trình tham gia của người lao động</h3>
        {inputs.map((i) => (
          <div key={i.label} className="mt-6">
            <div className="flex items-center justify-between">
              <label className="text-[0.82rem] font-semibold text-ink-soft">{i.label}</label>
              <span className="font-display whitespace-nowrap text-lg text-forest">{i.value} {i.unit}</span>
            </div>
            <input
              type="range"
              min={0}
              max={i.max}
              value={i.value}
              onChange={(e) => i.set(Number(e.target.value))}
              className="mt-2 w-full accent-forest"
              aria-label={i.label}
            />
          </div>
        ))}
        <div className="mt-6">
          <label className="text-[0.82rem] font-semibold text-ink-soft">
            Bình quân tiền lương tháng đóng (6 tháng gần nhất)
          </label>
          <input
            type="number"
            value={avgSalary}
            onChange={(e) => setAvgSalary(Math.max(0, Number(e.target.value)))}
            className="mt-2 w-full rounded-xl border border-line bg-paper-soft px-3.5 py-3 text-[0.95rem] outline-none focus:border-forest"
          />
        </div>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div
            key={row.title}
            className="card-tilt rounded-3xl border border-line bg-paper-soft p-6 shadow-card"
          >
            <p className="eyebrow">{row.title}</p>
            <p className="font-display mt-2 text-[2.1rem] leading-none text-forest">{VND(row.value)} đ</p>
            <p className="mt-3 flex items-center gap-2 text-[0.82rem] text-ink-soft">
              <Icon name="spark" size={14} className="text-brass" /> {row.formula}
            </p>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-faint">{row.note}</p>
          </div>
        ))}
        <div className="rounded-3xl border border-forest/20 bg-mint/35 p-6">
          <h4 className="font-display text-lg text-ink">Mốc thời gian phải nhớ khi nghỉ việc</h4>
          <ul className="mt-3 space-y-2 text-[0.88rem] leading-relaxed text-ink-soft">
            <li>• Trong <strong>14 ngày làm việc</strong>, doanh nghiệp phải thanh toán các khoản và xác nhận thời gian đóng BHXH (tối đa 30 ngày với một số trường hợp tại Điều 48 Bộ luật Lao động).</li>
            <li>• Trong <strong>3 tháng</strong> kể từ ngày chấm dứt hợp đồng, người lao động nộp hồ sơ hưởng trợ cấp thất nghiệp.</li>
            <li>• Trợ cấp được tính từ <strong>ngày làm việc thứ 11</strong> kể từ ngày nộp đủ hồ sơ.</li>
            <li>• Hằng tháng, trong <strong>3 ngày làm việc</strong> đầu của tháng hưởng, phải thông báo việc tìm việc làm.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
