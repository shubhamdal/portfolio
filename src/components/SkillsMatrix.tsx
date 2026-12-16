"use client";

import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function SkillsMatrix() {
  return (
    <section id="skills" className="py-24 border-t border-[#121314]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-14 items-end">
            <div className="lg:col-span-6">
              <p className="editorial-kicker">05 / Capabilities</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#121314] leading-[1.02] mt-2">
                Technical stack &amp;{" "}
                <span className="italic text-[#0F5C52]">verified credentials.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="text-sm sm:text-base text-[#57534E] max-w-md lg:ml-auto leading-relaxed">
                Core engineering pillars across distributed lakehouses, multi-agent systems, and
                Google Cloud infrastructure.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Typographic Capabilities Matrix (Clean Hairline Rows, No Over-Nested Cards) */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {portfolioData.skills.map((cat, idx) => (
              <div key={cat.title} className="atelier-card rounded-2xl p-6 sm:p-7 flex flex-col">
                <div className="pb-5 mb-4 border-b border-[#121314]/10">
                  <span className="font-mono text-[11px] text-[#B85D3B] tracking-[0.14em] uppercase">
                    Pillar 0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] text-[#121314] leading-tight mt-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#57534E] leading-relaxed mt-2">
                    {cat.description}
                  </p>
                </div>

                <ul className="divide-y divide-[#121314]/8">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-[13px]"
                    >
                      <span className="text-[#121314] font-medium">{skill.name}</span>
                      {skill.level && (
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider shrink-0 ${
                            skill.level === "Expert"
                              ? "text-[#0F5C52] font-semibold"
                              : skill.level === "Advanced"
                              ? "text-[#4A4742]"
                              : "text-[#78736A]"
                          }`}
                        >
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Verified Credentials Gallery */}
        <Reveal delayMs={110}>
          <div className="mt-20 pt-14 border-t border-[#121314]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="editorial-kicker">Verified Credentials</p>
                <h3 className="font-display text-3xl sm:text-4xl text-[#121314] mt-1.5">
                  Professional Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-[#78736A]">
                {portfolioData.certifications.length} Active Badges · Verified on Credly
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {portfolioData.certifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-card group rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-36 h-36 sm:w-40 sm:h-40 relative mb-4 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                      <Image
                        src={cert.badgeImage}
                        alt={cert.name}
                        fill
                        sizes="(max-width: 768px) 144px, 160px"
                        className="object-contain"
                      />
                    </div>

                    {cert.category && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F5C52] mb-2">
                        {cert.category}
                      </span>
                    )}

                    <h4 className="text-sm font-bold text-[#121314] group-hover:text-[#0F5C52] transition-colors leading-snug mb-1">
                      {cert.name}
                    </h4>

                    <p className="text-xs text-[#78736A]">{cert.issuer}</p>
                  </div>

                  <div className="pt-3.5 mt-4 border-t border-[#121314]/8 flex items-center justify-center gap-1.5 font-mono text-[11px] font-medium text-[#0F5C52]">
                    <span>Verify on Credly</span>
                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
