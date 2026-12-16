"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { MapPin, Calendar } from "lucide-react";
import { GoogleLogo, CarelonLogo, DeloitteLogo, CognizantLogo } from "@/components/Icons";
import Reveal from "@/components/Reveal";

export default function ExperienceTimeline() {
  const [selectedPastIndex, setSelectedPastIndex] = useState<number>(0);

  const getCompanyLogo = (company: string, sizeClass = "w-6 h-6") => {
    if (company === "Google") return <GoogleLogo className={`${sizeClass} flex-shrink-0`} />;
    if (company === "Carelon") return <CarelonLogo className={`${sizeClass} flex-shrink-0`} />;
    if (company === "Deloitte") return <DeloitteLogo className={`${sizeClass} flex-shrink-0`} />;
    return <CognizantLogo className={`${sizeClass} flex-shrink-0`} />;
  };

  const googleExp = portfolioData.experience[0];
  const pastExperiences = portfolioData.experience.slice(1);
  const activePastExp = pastExperiences[selectedPastIndex] || pastExperiences[0];

  return (
    <section id="experience" className="py-24 border-t border-[#121314]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-6">
              <p className="editorial-kicker">03 / Experience</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#121314] leading-[1.02] mt-2">
                A decade across{" "}
                <span className="italic text-[#0F5C52]">global engineering</span> teams.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="text-sm sm:text-base text-[#57534E] max-w-md lg:ml-auto leading-relaxed">
                Delivering production Big Data platforms, regulatory banking systems, and Agentic AI
                across Google, Carelon, Deloitte, and Cognizant.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 1. Flagship Google Editorial Monograph */}
        {googleExp && (
          <Reveal delayMs={60}>
            <div className="atelier-card rounded-2xl p-7 sm:p-10 mb-14 relative overflow-hidden">
              {/* Subtle top architectural bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0F5C52]" />

              {/* Role Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#121314]/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F2EB] border border-[#121314]/10 flex items-center justify-center shrink-0">
                    {getCompanyLogo(googleExp.company, "w-7 h-7")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-3xl sm:text-4xl text-[#121314] leading-none">
                        {googleExp.company}
                      </h3>
                      <span className="text-sm sm:text-base font-medium text-[#57534E]">
                        — {googleExp.role}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#78736A] mt-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0F5C52]" />
                        {googleExp.location}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-[#0F5C52] font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {googleExp.period}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="self-start sm:self-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F5C52] bg-[#0F5C52]/10 px-3 py-1 rounded-full">
                  Current Role
                </span>
              </div>

              {/* Summary */}
              <p className="text-base text-[#292724] leading-[1.75] max-w-3xl py-6">
                {googleExp.summary}
              </p>

              {/* Hairline 2x2 Key Deliverables */}
              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#121314]/10">
                {googleExp.achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className={`py-5 ${
                      idx % 2 === 0 ? "md:pr-8 md:border-r md:border-[#121314]/10" : "md:pl-8"
                    } ${idx >= 2 ? "border-t border-[#121314]/10" : ""} ${
                      idx === 1 ? "border-t md:border-t-0 border-[#121314]/10" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-[11px] text-[#B85D3B] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-[#4A4742] leading-[1.7]">{item}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stack */}
              <div className="pt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-[#4A4742]">
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#78736A]">
                  Core Stack
                </span>
                {googleExp.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    <span className="text-[#121314] font-medium">{tech}</span>
                    {idx < googleExp.technologies.length - 1 && (
                      <span className="text-[#121314]/20">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 2. Earlier Engineering Chapters */}
        <Reveal delayMs={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Tabs */}
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#78736A] mb-4">
                Earlier Chapters · 2016 — 2022
              </p>
              <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {pastExperiences.map((exp, idx) => {
                  const isActive = idx === selectedPastIndex;
                  return (
                    <button
                      key={exp.company}
                      type="button"
                      onClick={() => setSelectedPastIndex(idx)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer shrink-0 lg:w-full ${
                        isActive
                          ? "bg-[#121314] text-[#F5F2EB] border-[#121314]"
                          : "bg-[#FCFBF8] text-[#4A4742] border-[#121314]/10 hover:border-[#121314]/25 hover:text-[#121314]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                            isActive ? "bg-[#F5F2EB]" : "bg-[#F5F2EB] border border-[#121314]/8"
                          }`}
                        >
                          {getCompanyLogo(exp.company, "w-4 h-4")}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">{exp.company}</div>
                          <div
                            className={`font-mono text-[11px] ${
                              isActive ? "text-[#B8B3A9]" : "text-[#78736A]"
                            }`}
                          >
                            {exp.period}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Detail */}
            {activePastExp && (
              <div className="lg:col-span-8 atelier-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#121314]/10">
                  <div>
                    <h3 className="font-display text-3xl text-[#121314] leading-tight">
                      {activePastExp.role}
                    </h3>
                    <p className="text-sm font-medium text-[#0F5C52] mt-1">
                      {activePastExp.company} · {activePastExp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#78736A]">{activePastExp.period}</span>
                </div>

                <p className="text-sm sm:text-base text-[#4A4742] leading-[1.75] mt-5">
                  {activePastExp.summary}
                </p>

                <ul className="space-y-3 mt-5 pt-5 border-t border-[#121314]/8">
                  {activePastExp.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#4A4742] leading-relaxed">
                      <span className="font-mono text-[11px] text-[#0F5C52] pt-0.5 shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-[#121314]/8">
                  {activePastExp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded bg-[#F5F2EB] text-[#4A4742] text-[11px] font-mono border border-[#121314]/8"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
