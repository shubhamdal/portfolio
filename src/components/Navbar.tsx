"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { openCommandPalette } from "@/components/CommandPalette";

export default function Navbar() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="w-full border-b border-[#0D0D0F]/10 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Crisp Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-display font-bold tracking-tight text-[#0D0D0F] hover:opacity-75 transition-opacity"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8491D] inline-block" aria-hidden="true" />
          <span>SHUBHAM CHAWLA</span>
        </Link>

        {/* Center: Live Hyderabad Presence */}
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-[#52525B] tracking-wider uppercase">
          <span>Hyderabad, IN</span>
          <span className="text-[#0D0D0F]/25">/</span>
          <span className="text-[#0D0D0F] font-medium">{istTime || "IST"}</span>
        </div>

        {/* Right: Quick-Ask & Direct Contact */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Quick-Ask command palette"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#0D0D0F]/14 hover:border-[#0D0D0F] text-xs font-medium text-[#0D0D0F] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#E8491D]" />
            <span className="hidden sm:inline">Quick-Ask</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#EFEDE8] text-[#52525B]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-[#F8F7F4] text-xs font-semibold transition-colors"
          >
            <span>Say Hi</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
