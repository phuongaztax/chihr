export type AdminType = "posts" | "services" | "jobs";

export type Field = {
  name: string;
  label: string;
  /** lines: mỗi dòng một mục · pairs: danh sách mục có hai ô, không thêm bớt */
  kind: "text" | "area" | "long" | "url" | "number" | "date" | "check" | "category" | "lines" | "pairs";
  optional?: boolean;
  keys?: [string, string];
  hint?: string;
};

export const ADMIN_TYPES: Record<AdminType, { label: string; path: string; fields: Field[] }> = {
  posts: {
    label: "Bài viết",
    path: "/blog",
    fields: [
      { name: "title", label: "Tiêu đề", kind: "text" },
      { name: "dek", label: "Mô tả dưới tiêu đề", kind: "area" },
      { name: "excerpt", label: "Tóm tắt (hiện trên Google)", kind: "area" },
      { name: "content", label: "Nội dung", kind: "long", hint: "Định dạng Markdown: ## tiêu đề mục, **chữ đậm**, - gạch đầu dòng." },
      { name: "categoryId", label: "Chuyên mục", kind: "category" },
      { name: "tags", label: "Thẻ", kind: "lines", hint: "Mỗi dòng một thẻ." },
      { name: "coverUrl", label: "Link ảnh bìa", kind: "url" },
      { name: "coverCredit", label: "Nguồn ảnh", kind: "text" },
      { name: "author", label: "Tác giả", kind: "text" },
      { name: "authorRole", label: "Chức danh tác giả", kind: "text" },
      { name: "authorNote", label: "Giới thiệu tác giả", kind: "area", optional: true },
      { name: "readingMinutes", label: "Số phút đọc", kind: "number" },
      { name: "publishedAt", label: "Ngày đăng", kind: "date" },
      { name: "pinned", label: "Ghim lên đầu", kind: "check" },
    ],
  },
  services: {
    label: "Dịch vụ",
    path: "/dich-vu",
    fields: [
      { name: "title", label: "Tên dịch vụ", kind: "text" },
      { name: "tagline", label: "Câu giới thiệu ngắn", kind: "text" },
      { name: "excerpt", label: "Mô tả", kind: "area" },
      { name: "priceFrom", label: "Giá từ (đồng)", kind: "number" },
      { name: "priceUnit", label: "Đơn vị tính giá", kind: "text" },
      { name: "setupFee", label: "Phí thiết lập (đồng, 0 là miễn phí)", kind: "number" },
      { name: "sla", label: "Cam kết chất lượng", kind: "area" },
      { name: "intro", label: "Đoạn giới thiệu", kind: "lines", hint: "Mỗi dòng một đoạn." },
      { name: "highlights", label: "Trong gói có sẵn", kind: "lines", hint: "Mỗi dòng một mục." },
      { name: "deliverables", label: "Bàn giao", kind: "pairs", keys: ["title", "detail"] },
      { name: "process", label: "Quy trình", kind: "pairs", keys: ["step", "detail"] },
      { name: "faq", label: "Hỏi đáp", kind: "pairs", keys: ["q", "a"] },
      { name: "metrics", label: "Con số nổi bật", kind: "pairs", keys: ["value", "label"] },
    ],
  },
  jobs: {
    label: "Việc làm",
    path: "/tuyen-dung",
    fields: [
      { name: "title", label: "Vị trí", kind: "text" },
      { name: "department", label: "Bộ phận", kind: "text" },
      { name: "location", label: "Địa điểm", kind: "text" },
      { name: "level", label: "Cấp bậc", kind: "text" },
      { name: "employmentType", label: "Hình thức", kind: "text" },
      { name: "salaryMin", label: "Lương từ (đồng)", kind: "number" },
      { name: "salaryMax", label: "Lương đến (đồng)", kind: "number" },
      { name: "summary", label: "Tóm tắt", kind: "area" },
      { name: "responsibilities", label: "Mô tả công việc", kind: "lines", hint: "Mỗi dòng một mục." },
      { name: "requirements", label: "Yêu cầu ứng viên", kind: "lines", hint: "Mỗi dòng một mục." },
      { name: "perks", label: "Quyền lợi", kind: "lines", hint: "Mỗi dòng một mục." },
      { name: "postedAt", label: "Ngày đăng", kind: "date" },
      { name: "closingAt", label: "Hạn nộp hồ sơ", kind: "date" },
    ],
  },
};

export const isAdminType = (v: string): v is AdminType => Object.hasOwn(ADMIN_TYPES, v);

/** Ngày theo giờ Việt Nam, dạng YYYY-MM-DD cho ô chọn ngày. */
export const dateInput = (value: Date | string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(value));

type Row = Record<string, unknown>;

/** Đọc form thành giá trị để ghi DB, hoặc trả về thông báo lỗi. */
export function parseAdminForm(type: AdminType, current: Row, form: FormData): { values: Row } | { error: string } {
  const values: Row = {};
  const text = (name: string) => String(form.get(name) ?? "").replace(/\r\n/g, "\n").trim();

  for (const f of ADMIN_TYPES[type].fields) {
    const raw = text(f.name);
    if (f.kind === "check") {
      values[f.name] = form.get(f.name) === "on";
    } else if (f.kind === "pairs") {
      const items = (current[f.name] as Record<string, string>[]) ?? [];
      const next = items.map((item, i) => ({
        ...item,
        ...Object.fromEntries(f.keys!.map((k) => [k, text(`${f.name}.${i}.${k}`)])),
      }));
      if (next.some((item) => f.keys!.some((k) => !item[k as keyof typeof item]))) {
        return { error: `Mục "${f.label}" còn ô trống.` };
      }
      values[f.name] = next;
    } else if (!raw) {
      if (!f.optional && f.kind !== "category") return { error: `"${f.label}" không được để trống.` };
      values[f.name] = null;
    } else if (f.kind === "lines") {
      values[f.name] = raw.split("\n").map((l) => l.trim()).filter(Boolean);
    } else if (f.kind === "number" || f.kind === "category") {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 0 || n > 2_147_483_647) return { error: `"${f.label}" phải là số nguyên không âm.` };
      values[f.name] = n;
    } else if (f.kind === "date") {
      const date = new Date(`${raw}T00:00:00+07:00`);
      if (Number.isNaN(date.getTime())) return { error: `"${f.label}" không hợp lệ.` };
      // Không đổi ngày thì giữ nguyên giờ đăng cũ.
      if (dateInput(current[f.name] as Date) !== raw) values[f.name] = date;
    } else {
      if (f.kind === "url" && !/^https:\/\/\S+$/.test(raw)) return { error: `"${f.label}" phải bắt đầu bằng https://` };
      values[f.name] = raw;
    }
  }

  if (type === "jobs" && Number(values.salaryMin) > Number(values.salaryMax)) {
    return { error: "Lương từ không được lớn hơn lương đến." };
  }
  if (type === "posts") values.updatedAt = new Date();
  return { values };
}
