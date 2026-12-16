"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { openCommandPalette } from "@/components/CommandPalette";

const HOME_SECTIONS = [
  { id: "hero", label: "Studio", href: "/#hero" },
  { id: "agent-shubham", label: "AgentShubham", href: "/#agent-shubham" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "story", label: "Story", href: "/#story" },
  { id: "writing", label: "Writing", href: "/#writing" },
];

export default function FloatingDock() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = [...HOME_SECTIONS.map((s) => s.id), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isBeyondCode = pathname === "/beyond-code";

  return (
    <nav
      aria-label="Floating site navigation"
      className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]"
    >
      <div className="floating-dock rounded-full p-1.5 flex items-center gap-0.5 sm:gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {HOME_SECTIONS.map((item) => {
          const isActive = !isBeyondCode && activeId === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? "bg-[#F8F7F4] text-[#0D0D0F] font-semibold"
                  : "text-[#D4D4D8] hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        <span className="w-px h-4 bg-white/15 mx-0.5 shrink-0" aria-hidden="true" />

        <Link
          href="/beyond-code"
          className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all ${
            isBeyondCode
              ? "bg-[#E8491D] text-white font-semibold"
              : "text-[#FCA58B] hover:text-white hover:bg-white/10"
          }`}
        >
          Beyond Code
        </Link>

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open command palette"
          className="ml-0.5 p-2 rounded-full text-[#D4D4D8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          title="Quick-Ask (⌘K)"
        >
          <Search className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
}
