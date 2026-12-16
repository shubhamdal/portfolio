"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, MapPin, Search } from "lucide-react";
import { GithubIcon, LinkedinIcon, MediumIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import { openCommandPalette } from "@/components/CommandPalette";
import Reveal from "@/components/Reveal";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="obsidian-stage py-24 sm:py-28 border-t border-[#121314]/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            {/* Left Editorial Invitation */}
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D98A6C]">
                06 / Contact
              </p>

              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] text-[#F5F2EB] leading-[0.96]">
                Let&apos;s build something{" "}
                <span className="italic text-[#58C4B0]">extraordinary.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#B8B3A9] leading-relaxed max-w-xl">
                Whether you want to talk distributed data architectures, production Agentic AI,
                AgentShubham, or potential collaborations, my inbox is always open.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="inline-flex items-center gap-2.5 bg-[#F5F2EB] hover:bg-[#58C4B0] text-[#111315] px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F5F2EB]/20 hover:border-[#F5F2EB]/45 text-[#F5F2EB] text-sm font-mono transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#58C4B0]" />
                      <span className="text-[#58C4B0]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#9A958C]" />
                      <span>{portfolioData.personal.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Channels Ledger */}
            <div className="lg:col-span-5 space-y-6">
              <div className="divide-y divide-[#F5F2EB]/12 border-t border-b border-[#F5F2EB]/12">
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between text-[#E5E0D6] hover:text-[#58C4B0] transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <LinkedinIcon className="w-4 h-4 text-[#58C4B0]" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9A958C] group-hover:text-[#58C4B0]">
                    <span>/in/shubhamchawla10</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between text-[#E5E0D6] hover:text-[#58C4B0] transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <GithubIcon className="w-4 h-4 text-[#58C4B0]" />
                    <span>GitHub</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9A958C] group-hover:text-[#58C4B0]">
                    <span>@shubhamgoogle</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                {portfolioData.personal.medium && (
                  <a
                    href={portfolioData.personal.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between text-[#E5E0D6] hover:text-[#58C4B0] transition-colors group"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <MediumIcon className="w-4 h-4 text-[#58C4B0]" />
                      <span>Medium</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9A958C] group-hover:text-[#58C4B0]">
                      <span>@shubu_google</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#9A958C]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#58C4B0]" />
                  <span>{portfolioData.personal.location}</span>
                </span>

                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="inline-flex items-center gap-1.5 text-[#B8B3A9] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <Search className="w-3 h-3 text-[#58C4B0]" />
                  <span>Press ⌘K to explore</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
