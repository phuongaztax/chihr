"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { PHONE_HREF } from "@/lib/site";

/** Trang quản trị không hiện đầu trang, chân trang của website. */
export function HideOnAdmin({ children }: { children: ReactNode }) {
  return /^\/admin(\/|$)/.test(usePathname()) ? null : children;
}

/** Nút lên đầu trang + thanh CTA cố định trên mobile. */
export function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Lên đầu trang"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-forest/25 bg-paper-soft text-forest shadow-lift transition-all duration-300 hover:-translate-y-1 sm:bottom-8 sm:right-8 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon name="arrow" size={20} className="-rotate-90" />
      </button>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-px border-t border-line bg-line sm:hidden">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 bg-paper-soft py-3.5 text-[0.86rem] font-semibold text-ink"
        >
          <Icon name="phone" size={17} className="text-forest" /> Gọi hotline
        </a>
        <Link
          href="/lien-he"
          className="flex flex-1 items-center justify-center gap-2 grad-brand py-3.5 text-[0.86rem] font-semibold text-paper-soft"
        >
          Đặt lịch tư vấn <Icon name="arrow" size={16} />
        </Link>
      </div>
    </>
  );
}
