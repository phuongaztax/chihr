import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Icon";
import { isAdmin } from "@/lib/admin-auth";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Quản trị",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const signedIn = await isAdmin();
  return (
    <div className="mx-auto max-w-[1000px] px-5 py-6 sm:px-6">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line pb-4 text-[0.9rem] font-medium">
        <Link href="/admin" aria-label="Trang quản trị">
          <Logo />
        </Link>
        {signedIn ? (
          <>
            <Link href="/admin" className="hover:text-forest">Nội dung</Link>
            <Link href="/admin/khach-hang" className="hover:text-forest">Khách gửi về</Link>
            <a href="/" target="_blank" className="hover:text-forest">Xem web</a>
            <form action={logout} className="ml-auto">
              <button type="submit" className="text-ink-soft hover:text-clay">Đăng xuất</button>
            </form>
          </>
        ) : null}
      </header>
      <div className="py-8">{children}</div>
    </div>
  );
}
