export const VND = (value: number) =>
  new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(value);

export const vndShort = (value: number) => {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)} triệu`;
  }
  if (value >= 1000) return `${(value / 1000).toFixed(0)} nghìn`;
  return `${value}`;
};

export const formatDate = (date: Date | string) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(date));

export const formatLongDate = (date: Date | string) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(date));

export const relativeDate = (date: Date | string) => {
  const then = new Date(date).getTime();
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days < 0) return "Sắp tới";
  if (days === 0) return "Hôm nay";
  if (days === 1) return "Hôm qua";
  if (days < 7) return `${days} ngày trước`;
  if (days < 30) return `${Math.floor(days / 7)} tuần trước`;
  if (days < 365) return `${Math.floor(days / 30)} tháng trước`;
  return formatDate(date);
};

export const slugify = (input: string) =>
  input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();

/** Luật Thuế TNCN 2025 + Nghị quyết 110/2025/UBTVQH15 — biểu lũy tiến 5 bậc, áp dụng từ kỳ tính thuế 2026 */
export const PIT_BRACKETS = [
  { limit: 10_000_000, rate: 0.05, deduct: 0 },
  { limit: 30_000_000, rate: 0.1, deduct: 500_000 },
  { limit: 60_000_000, rate: 0.2, deduct: 3_500_000 },
  { limit: 100_000_000, rate: 0.3, deduct: 9_500_000 },
  { limit: Infinity, rate: 0.35, deduct: 14_500_000 },
];

export const BENEFIT_SELF = 15_500_000; // giảm trừ bản thân
export const BENEFIT_DEPENDENT = 6_200_000; // giảm trừ mỗi người phụ thuộc
export const REFERENCE_LEVEL = 2_530_000; // mức tham chiếu (20x = trần BHXH)

/** Lương tối thiểu vùng theo năm — NĐ 293/2025 (2026) và NĐ 399/2026 (từ 01/01/2027) */
export const MIN_WAGE: Record<2026 | 2027, number[]> = {
  2026: [5_310_000, 4_730_000, 4_140_000, 3_700_000],
  2027: [5_700_000, 5_080_000, 4_450_000, 4_040_000],
};

export const MIN_WAGE_HOUR: Record<2026 | 2027, number[]> = {
  2026: [25_500, 22_700, 20_000, 17_800],
  2027: [27_400, 24_400, 21_400, 19_400],
};

/**
 * Mức doanh nghiệp đóng quỹ tai nạn lao động, bệnh nghề nghiệp (Điều 3 NĐ 424/2026/NĐ-CP):
 * 0,3% từ 01/02/2027 đến hết 31/12/2027, ngoài khoảng đó là 0,5%. Kỳ 2027 tính theo mức 0,3%.
 */
export const ACCIDENT_FUND_RATE: Record<2026 | 2027, number> = { 2026: 0.005, 2027: 0.003 };

/** Tổng tỷ lệ doanh nghiệp đóng: 14% hưu trí + 3% ốm đau thai sản + quỹ TNLĐ + 3% BHYT + 1% BHTN */
export const employerRate = (year: 2026 | 2027) => 0.21 + ACCIDENT_FUND_RATE[year];

export const calcPit = (taxable: number) => {
  if (taxable <= 0) return 0;
  const bracket = PIT_BRACKETS.find((b) => taxable <= b.limit)!;
  return Math.max(0, taxable * bracket.rate - bracket.deduct);
};

export type PayrollInput = {
  gross: number;
  allowances: number; // phụ cấp chịu BHXH
  taxExempt: number; // ăn trưa, công tác phí...
  dependents: number;
  region: 1 | 2 | 3 | 4;
  year?: 2026 | 2027;
};

export type PayrollResult = {
  insuranceBase: number;
  employeeInsurance: number;
  employerInsurance: number;
  taxableIncome: number;
  pit: number;
  net: number;
  totalEmployerCost: number;
  regionFloor: number;
  bhxhCeiling: number;
  bhtnCeiling: number;
  effectiveRate: number;
};

export const calcPayroll = (input: PayrollInput): PayrollResult => {
  const regionIdx = input.region - 1;
  const regionFloor = MIN_WAGE[input.year ?? 2027][regionIdx];
  const bhxhCeiling = REFERENCE_LEVEL * 20;
  const bhtnCeiling = regionFloor * 20;

  // Sàn đóng BHXH là mức tham chiếu, không phải lương tối thiểu vùng (Điều 31 Luật BHXH 2024)
  const salary = Math.max(input.gross + input.allowances, REFERENCE_LEVEL);
  const bhxhBhytBase = Math.min(salary, bhxhCeiling);
  const bhtnBase = Math.min(salary, bhtnCeiling);

  const employee =
    bhxhBhytBase * 0.08 + bhxhBhytBase * 0.015 + bhtnBase * 0.01;
  const employer =
    bhxhBhytBase * (0.14 + 0.03 + ACCIDENT_FUND_RATE[input.year ?? 2027]) + bhxhBhytBase * 0.03 + bhtnBase * 0.01;

  const incomeAfterInsurance = input.gross + input.allowances - employee;
  const deductions =
    BENEFIT_SELF + input.dependents * BENEFIT_DEPENDENT + input.taxExempt;
  const taxable = Math.max(0, incomeAfterInsurance - deductions);
  const pit = calcPit(taxable);
  const net = input.gross + input.allowances - employee - pit;
  const totalEmployerCost = input.gross + input.allowances + employer;

  return {
    insuranceBase: bhxhBhytBase,
    employeeInsurance: Math.round(employee),
    employerInsurance: Math.round(employer),
    taxableIncome: Math.round(taxable),
    pit: Math.round(pit),
    net: Math.round(net),
    totalEmployerCost: Math.round(totalEmployerCost),
    regionFloor,
    bhxhCeiling,
    bhtnCeiling,
    effectiveRate:
      input.gross + input.allowances > 0
        ? (pit / (input.gross + input.allowances)) * 100
        : 0,
  };
};

/** Lấy chữ cái đầu của tối đa 2 từ, dùng cho avatar tác giả ("Chị HR" -> "CH"). */
export const initials = (name: string, max = 2) =>
  (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, max)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

/**
 * Trợ cấp thôi việc (Điều 46 BLLĐ 2019, Điều 8 NĐ 145/2020): nửa tháng lương cho mỗi năm,
 * sau khi trừ thời gian đã tham gia BHTN. Tháng lẻ đến 6 tháng tính nửa năm, trên 6 tháng tính một năm.
 */
export const calcSeverance = (workingMonths: number, bhtnMonths: number, avgSalary: number) => {
  const months = workingMonths < 12 ? 0 : Math.max(0, workingMonths - bhtnMonths);
  const rest = months % 12;
  const years = Math.floor(months / 12) + (rest === 0 ? 0 : rest <= 6 ? 0.5 : 1);
  return { months, years, amount: years * 0.5 * avgSalary };
};
