"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/lib/hooks";

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <Tag
      // @ts-expect-error polymorphic ref
      ref={ref}
      data-reveal={shown ? "in" : "out"}
      style={{ transitionDelay: `${delay}ms` }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <span className="eyebrow flex items-center gap-2">
          <span className="h-[2px] w-10 grad-line" />
          {eyebrow}
        </span>
        <h2 className="font-display balanced mt-3 text-3xl leading-[1.12] text-ink sm:text-[2.6rem]">
          {title}
        </h2>
        {lead ? (
          <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">{lead}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
