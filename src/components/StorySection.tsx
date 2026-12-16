"use client";

import { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { GoogleLogo, CarelonLogo, DeloitteLogo, CognizantLogo } from "@/components/Icons";
import { ExternalLink, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function StorySection() {
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);

  const getCompanyLogo = (company: string, sizeClass = "w-5 h-5") => {
    if (company === "Google") return <GoogleLogo className={`${sizeClass} shrink-0`} />;
    if (company === "Carelon") return <CarelonLogo className={`${sizeClass} shrink-0`} />;
    if (company === "Deloitte") return <DeloitteLogo className={`${sizeClass} shrink-0`} />;
    return <CognizantLogo className={`${sizeClass} shrink-0`} />;
  };

  const activeExp = portfolioData.experience[selectedExpIdx] || portfolioData.experience[0];

  return (
    <section id="story" className="py-24 sm:py-32 border-b border-[#0D0D0F]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Part 1: Unified Career Story (Zero Duplicate Company Lists!) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Intro & Company Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium">
                  The Story
                </span>
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#0D0D0F] leading-[0.98] mt-2">
                  Where I&apos;ve built.
                </h2>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed mt-3">
                  From migrating banking mainframes to Hadoop, to Spark test engines, to enterprise
                  lakehouses and production Agentic AI at Google.
                </p>
              </div>

              {/* Clean Interactive Company Switcher */}
              <div className="divide-y divide-[#0D0D0F]/10 border-y border-[#0D0D0F]/10">
                {portfolioData.experience.map((exp, idx) => {
                  const isActive = idx === selectedExpIdx;
                  return (
                    <button
                      key={exp.company}
                      type="button"
                      onClick={() => setSelectedExpIdx(idx)}
                      className={`w-full py-4 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                        isActive ? "bg-white shadow-xs" : "hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#F8F7F4] border border-[#0D0D0F]/10 flex items-center justify-center shrink-0">
                          {getCompanyLogo(exp.company, "w-5 h-5")}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-base text-[#0D0D0F]">
                              {exp.company}
                            </span>
                            {idx === 0 && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#00A86B] font-semibold">
                                Now
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-[#71717A] block truncate">{exp.role}</span>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          isActive ? "text-[#E8491D] font-semibold" : "text-[#71717A]"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Role Detail Panel */}
            {activeExp && (
              <div className="lg:col-span-7 studio-surface rounded-2xl p-6 sm:p-9 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#0D0D0F]/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F8F7F4] border border-[#0D0D0F]/10 flex items-center justify-center shrink-0">
                      {getCompanyLogo(activeExp.company, "w-7 h-7")}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0D0D0F] leading-tight">
                        {activeExp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#71717A] mt-1">
                        <span className="text-[#0D0D0F] font-semibold">{activeExp.company}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#E8491D]" />
                          {activeExp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#F8F7F4] border border-[#0D0D0F]/10 text-[#0D0D0F]">
                    {activeExp.period}
                  </span>
                </div>

                <p className="text-base text-[#27272A] leading-relaxed">{activeExp.summary}</p>

                <ul className="space-y-3.5 pt-2">
                  {activeExp.achievements.map((item, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-3 text-sm text-[#3F3F46] leading-relaxed">
                      <span className="font-mono text-xs text-[#E8491D] font-semibold pt-0.5 shrink-0">
                        0{aIdx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-5 border-t border-[#0D0D0F]/8">
                  {activeExp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#F8F7F4] border border-[#0D0D0F]/10 text-[11px] font-mono text-[#27272A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Part 2: Clean Craft Map (No Self-Rated "Proficient" Bars!) */}
        <Reveal delayMs={70}>
          <div className="pt-16 border-t border-[#0D0D0F]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium">
                  Toolbox
                </span>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0D0D0F] mt-1.5">
                  Core Stack &amp; Craft
                </h3>
              </div>
              <p className="text-sm text-[#52525B] max-w-md sm:text-right">
                The platforms, protocols, and runtimes behind everything I ship.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolioData.skills.map((cat, idx) => (
                <div
                  key={cat.title}
                  className="bg-white rounded-2xl border border-[#0D0D0F]/10 p-6 flex flex-col"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#E8491D] font-semibold">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display font-bold text-xl text-[#0D0D0F] mt-1">
                      {cat.title}
                    </h4>
                    <p className="text-xs text-[#71717A] leading-relaxed mt-2 mb-5">
                      {cat.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#0D0D0F]/8">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-1 rounded-full bg-[#F8F7F4] border border-[#0D0D0F]/10 text-xs font-medium text-[#18181B]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Part 3: Verified Certifications Gallery */}
        <Reveal delayMs={100}>
          <div className="pt-16 border-t border-[#0D0D0F]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00A86B] font-medium">
                  Credly Verified
                </span>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0D0D0F] mt-1.5">
                  Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-[#71717A]">
                Click any badge to verify live on Credly
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {portfolioData.certifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-surface group rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-36 h-36 relative mb-4 group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src={cert.badgeImage}
                        alt={cert.name}
                        fill
                        sizes="144px"
                        className="object-contain"
                      />
                    </div>
                    <h4 className="font-display font-bold text-sm text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors leading-snug">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-[#71717A] mt-1">{cert.issuer}</p>
                  </div>

                  <div className="pt-3.5 mt-4 border-t border-[#0D0D0F]/8 flex items-center justify-center gap-1.5 font-mono text-[11px] font-medium text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors">
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
