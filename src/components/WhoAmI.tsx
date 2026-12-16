"use client";

import Link from "next/link";
import { GoogleLogo, CarelonLogo, DeloitteLogo, CognizantLogo } from "@/components/Icons";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function WhoAmI() {
  const companies = [
    {
      name: "Google",
      role: "AI & Data Engineer",
      period: "2022 — Present",
      logo: <GoogleLogo className="w-5 h-5" />,
      isCurrent: true,
    },
    {
      name: "Carelon",
      role: "Senior Data Engineer",
      period: "2021 — 2022",
      logo: <CarelonLogo className="w-5 h-5" />,
      isCurrent: false,
    },
    {
      name: "Deloitte",
      role: "Business Technology Analyst",
      period: "2018 — 2021",
      logo: <DeloitteLogo className="w-5 h-5" />,
      isCurrent: false,
    },
    {
      name: "Cognizant",
      role: "Programmer Analyst",
      period: "2016 — 2018",
      logo: <CognizantLogo className="w-5 h-5" />,
      isCurrent: false,
    },
  ];

  return (
    <section id="whoami" className="py-24 border-t border-[#121314]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-4">
              <p className="editorial-kicker">01 / About</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#121314] leading-[1.02] mt-2">
                Engineering with{" "}
                <span className="italic text-[#0F5C52]">precision</span> &amp; scale.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="h-px w-full bg-[#121314]/10 hidden lg:block mb-4" />
            </div>
          </div>

          {/* 2-Column Editorial Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Narrative */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-[#292724] leading-[1.75]">
                I am an <strong className="text-[#121314] font-semibold">AI &amp; Data Engineer at Google</strong>{" "}
                with over <strong className="text-[#121314] font-semibold">10+ years of global experience</strong>{" "}
                architecting mission-critical data platforms, distributed streaming pipelines, and
                production Agentic AI systems.
              </p>
              <p className="text-sm sm:text-base text-[#57534E] leading-[1.8]">
                My work sits at the intersection of high-throughput Big Data lakehouses and
                deterministic multi-agent orchestration—partnering with Tier-1 banks and global
                enterprises while building state-of-the-art personal AI infrastructure like{" "}
                <strong className="text-[#121314] font-semibold">AgentShubham</strong>.
              </p>

              <div className="pt-3">
                <Link
                  href="/beyond-code"
                  className="editorial-link text-sm font-semibold text-[#0F5C52] gap-1.5 group"
                >
                  <span>Beyond engineering: Triathlons, Cricket, Chess &amp; 11 Countries</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Architectural Career Ledger */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#121314]/15">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#78736A]">
                  Career Trajectory
                </span>
                <span className="font-mono text-[11px] text-[#78736A]">2016 — Present</span>
              </div>

              <div className="divide-y divide-[#121314]/10">
                {companies.map((c) => (
                  <div
                    key={c.name}
                    className="py-4 flex items-center justify-between gap-4 group hover:pl-1.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#FCFBF8] border border-[#121314]/10 flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(18,19,20,0.03)]">
                        {c.logo}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm sm:text-base font-semibold text-[#121314] group-hover:text-[#0F5C52] transition-colors">
                            {c.name}
                          </span>
                          {c.isCurrent && (
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F5C52] bg-[#0F5C52]/10 px-2 py-0.5 rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#78736A] truncate mt-0.5">{c.role}</p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-[#57534E] shrink-0">{c.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
