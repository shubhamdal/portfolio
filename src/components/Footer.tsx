"use client";

import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp } from "lucide-react";
import { GeminiIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0C] text-[#71717A] pt-8 pb-24 text-xs">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 font-mono text-[11px]">
          <span className="text-[#F8F7F4] font-semibold">{portfolioData.personal.name}</span>
          <span className="text-white/20">·</span>
          <span>Hyderabad, India</span>
          <span className="text-white/20">·</span>
          <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
            <GeminiIcon className="w-3.5 h-3.5" />
            <span>Built with Gemini</span>
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-[11px]">
          <Link href="/beyond-code" className="hover:text-white transition-colors">
            Beyond Code
          </Link>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-[#F8F7F4] hover:text-[#E8491D] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
