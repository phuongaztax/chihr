import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { ADMIN_TYPES, type AdminType } from "@/lib/admin-fields";
import { getJobs, getPosts, getServices } from "@/lib/repo";
import { loadSampleContent } from "./actions";

export const dynamic = "force-dynamic";

async function loadAll() {
  try {
    const [services, posts, jobs] = await Promise.all([getServices(), getPosts({ limit: 1000 }), getJobs()]);
    return { services, posts, jobs };
  } catch (error) {
    console.error("Quản trị, tải nội dung:", error);
    return null;
  }
}

export default async function AdminHome() {
  await requireAdmin();
  const data = await loadAll();

  if (!data) {
    return (
      <p className="rounded-2xl bg-clay/10 p-5 text-clay">
        Chưa kết nối được cơ sở dữ liệu nên chưa sửa được nội dung. Kiểm tra DATABASE_URL trong file .env.
      </p>
    );
  }

  if (!data.posts.length && !data.services.length && !data.jobs.length) {
    return (
      <form action={loadSampleContent}>
        <h1 className="font-display text-[1.9rem]">Chưa có nội dung</h1>
        <p className="mt-3 text-ink-soft">
          Web đang hiện nội dung có sẵn trong mã nguồn. Nạp nội dung đó vào cơ sở dữ liệu để bắt đầu sửa.
        </p>
        <button type="submit" className="mt-5 rounded-full bg-forest px-5 py-3 font-semibold text-paper-soft">
          Nạp nội dung có sẵn
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-10">
      <h1 className="font-display text-[1.9rem]">Chọn nội dung cần sửa</h1>
      {(["services", "posts", "jobs"] as AdminType[]).map((type) => (
        <section key={type}>
          <h2 className="text-[1.1rem] font-semibold">
            {ADMIN_TYPES[type].label} ({data[type].length})
          </h2>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-paper-soft">
            {data[type].map((item) => (
              <li key={item.id}>
                <Link href={`/admin/${type}/${item.id}`} className="flex justify-between gap-4 px-5 py-3 text-[0.92rem] hover:text-forest">
                  <span>{item.title}</span>
                  <span className="shrink-0 font-semibold text-forest">Sửa</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
