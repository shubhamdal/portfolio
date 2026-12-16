"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, MediumIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="jet-stage pt-24 sm:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="space-y-8 pb-16 border-b border-white/12">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium block">
              Say Hello
            </span>

            <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-[5rem] text-[#F8F7F4] leading-[0.95] max-w-4xl">
              Got something ambitious in mind?{" "}
              <span className="text-[#A1A1AA]">Let&apos;s talk.</span>
            </h2>

            {/* Giant Tactile Click-to-Copy Email */}
            <div className="pt-4">
              <button
                type="button"
                onClick={copyEmail}
                className="group text-left inline-flex flex-wrap items-center gap-4 cursor-pointer focus:outline-none"
                aria-label="Copy email address to clipboard"
              >
                <span className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white border-b-2 border-white/25 group-hover:border-[#E8491D] group-hover:text-[#E8491D] transition-colors pb-1 break-all">
                  {copied ? "Copied to clipboard!" : portfolioData.personal.email}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 group-hover:bg-[#E8491D] text-white text-xs font-mono transition-colors">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Click to copy</span>
                    </>
                  )}
                </span>
              </button>
            </div>

            {/* Direct Channels */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F7F4] hover:bg-[#E8491D] text-[#0A0A0C] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Open Mail App</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/6 hover:bg-white/15 border border-white/12 text-[#F8F7F4] text-xs sm:text-sm font-medium transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/6 hover:bg-white/15 border border-white/12 text-[#F8F7F4] text-xs sm:text-sm font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {portfolioData.personal.medium && (
                <a
                  href={portfolioData.personal.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/6 hover:bg-white/15 border border-white/12 text-[#F8F7F4] text-xs sm:text-sm font-medium transition-colors"
                >
                  <MediumIcon className="w-4 h-4" />
                  <span>Medium</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
