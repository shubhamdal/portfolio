"use client";

import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, MediumIcon, GeminiIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[#F5F2EB]/10 bg-[#111315] text-[#9A958C] py-8 text-xs">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Left: Editorial Credit */}
        <div className="text-center sm:text-left space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <p className="text-[#E5E0D6] font-medium">
              Designed &amp; Engineered by{" "}
              <span className="font-display text-base text-[#F5F2EB] tracking-normal">
                {portfolioData.personal.name}
              </span>
            </p>
            <span className="text-[#F5F2EB]/20">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#B8B3A9]">
              <GeminiIcon className="w-3.5 h-3.5" />
              <span>Built with Gemini</span>
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#78736A] flex items-center gap-2 justify-center sm:justify-start">
            <span>AI &amp; Data Engineer @ Google</span>
            <span>·</span>
            <Link
              href="/beyond-code"
              className="hover:text-[#58C4B0] transition-colors underline decoration-dotted underline-offset-4"
            >
              Beyond Code
            </Link>
          </p>
        </div>

        {/* Right: Socials & Back to Top */}
        <div className="flex items-center gap-5">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9A958C] hover:text-[#F5F2EB] transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9A958C] hover:text-[#F5F2EB] transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          {portfolioData.personal.medium && (
            <a
              href={portfolioData.personal.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A958C] hover:text-[#F5F2EB] transition-colors"
              aria-label="Medium Articles"
            >
              <MediumIcon className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="text-[#9A958C] hover:text-[#F5F2EB] transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E5E0D6] hover:text-[#58C4B0] px-2.5 py-1 rounded border border-[#F5F2EB]/15 hover:border-[#58C4B0]/50 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
