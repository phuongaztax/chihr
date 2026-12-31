import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditForm } from "@/components/admin/Forms";
import { db } from "@/db";
import { jobs, posts, services } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { ADMIN_TYPES, dateInput, isAdminType } from "@/lib/admin-fields";
import { getCategories } from "@/lib/repo";

export const dynamic = "force-dynamic";

const TABLES = { posts, services, jobs };

export default async function EditPage({ params }: { params: Promise<{ type: string; id: string }> }) {
  await requireAdmin();
  const { type, id } = await params;
  if (!isAdminType(type) || !/^\d{1,9}$/.test(id)) notFound();

  const table = TABLES[type];
  const [row] = await db.select().from(table).where(eq(table.id, Number(id))).limit(1);
  if (!row) notFound();

  const { fields, path, label } = ADMIN_TYPES[type];
  const source = row as Record<string, unknown>;
  const values = Object.fromEntries(
    fields.map((f) => [f.name, f.kind === "date" ? dateInput(source[f.name] as Date) : source[f.name]]),
  );
  const categories = type === "posts" ? (await getCategories()).map((c) => ({ id: c.id, name: c.name })) : [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.88rem]">
        <Link href="/admin" className="text-forest hover:underline">← Danh sách</Link>
        <a href={`${path}/${row.slug}`} target="_blank" className="text-forest hover:underline">Xem trên web</a>
      </div>
      <p className="eyebrow mt-6">{label}</p>
      <h1 className="font-display mt-1 text-[1.7rem] leading-tight">{row.title}</h1>
      <EditForm type={type} id={row.id} fields={fields} values={values} categories={categories} />
    </div>
  );
}
