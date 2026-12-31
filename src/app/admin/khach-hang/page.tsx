import { desc } from "drizzle-orm";
import { db } from "@/db";
import { applications, leads } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { formatDate, VND } from "@/lib/format";

export const dynamic = "force-dynamic";

async function load() {
  try {
    return await Promise.all([
      db.select().from(leads).orderBy(desc(leads.createdAt)).limit(200),
      db.select().from(applications).orderBy(desc(applications.createdAt)).limit(200),
    ]);
  } catch (error) {
    console.error("Quản trị, tải khách gửi về:", error);
    return null;
  }
}

function Entry({ code, date, name, phone, email, lines }: {
  code: string;
  date: Date;
  name: string;
  phone: string;
  email: string;
  lines: (string | null | undefined | false)[];
}) {
  return (
    <li className="px-5 py-4 text-[0.92rem]">
      <p className="flex flex-wrap justify-between gap-2">
        <strong>{name}</strong>
        <span className="text-ink-soft">{code} · {formatDate(date)}</span>
      </p>
      <p className="mt-1 flex flex-wrap gap-x-5 text-forest">
        <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
        <a href={`mailto:${email}`} className="break-all">{email}</a>
      </p>
      {lines.filter(Boolean).map((l) => (
        <p key={l as string} className="mt-1 whitespace-pre-line break-words text-ink-soft">{l}</p>
      ))}
    </li>
  );
}

const list = "mt-3 divide-y divide-line rounded-2xl border border-line bg-paper-soft";
const code = (prefix: string, id: number) => `${prefix}-${String(id).padStart(5, "0")}`;

export default async function CustomersPage() {
  await requireAdmin();
  const data = await load();
  if (!data) return <p className="rounded-2xl bg-clay/10 p-5 text-clay">Chưa kết nối được cơ sở dữ liệu.</p>;
  const [leadRows, applicationRows] = data;

  return (
    <div className="space-y-10">
      <h1 className="font-display text-[1.9rem]">Khách gửi về</h1>
      <section>
        <h2 className="text-[1.1rem] font-semibold">Yêu cầu tư vấn</h2>
        <ul className={list}>
          {leadRows.map((l) => (
            <Entry
              key={l.id}
              code={code("CHR", l.id)}
              date={l.createdAt}
              name={l.name}
              phone={l.phone}
              email={l.email}
              lines={[
                l.company && `Doanh nghiệp: ${l.company}`,
                l.headcount && `Quy mô: ${l.headcount}`,
                l.serviceSlug && `Dịch vụ: ${l.serviceSlug}`,
                l.message,
              ]}
            />
          ))}
          {!leadRows.length ? <li className="px-5 py-4 text-ink-soft">Chưa có yêu cầu nào.</li> : null}
        </ul>
      </section>
      <section>
        <h2 className="text-[1.1rem] font-semibold">Hồ sơ ứng tuyển</h2>
        <ul className={list}>
          {applicationRows.map((a) => (
            <Entry
              key={a.id}
              code={code("UD", a.id)}
              date={a.createdAt}
              name={a.name}
              phone={a.phone}
              email={a.email}
              lines={[
                `Vị trí: ${a.jobSlug}`,
                `Kinh nghiệm: ${a.experience}`,
                a.expectedSalary != null && `Lương mong muốn: ${VND(a.expectedSalary)}đ`,
                a.note,
              ]}
            />
          ))}
          {!applicationRows.length ? <li className="px-5 py-4 text-ink-soft">Chưa có hồ sơ nào.</li> : null}
        </ul>
      </section>
      <p className="text-[0.85rem] text-ink-soft">Mỗi danh sách hiện tối đa 200 mục mới nhất.</p>
    </div>
  );
}
