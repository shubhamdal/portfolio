"use client";

import { useMemo, useState } from "react";
import { portfolioData, SystemProject } from "@/data/portfolio";
import { ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";

export default function FeaturedSystems() {
  const systems = useMemo(
    () => portfolioData.featuredSystems.filter((item) => !item.featured),
    []
  );

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(systems[0]?.id || "");

  const categories = [
    { id: "all", label: "All" },
    { id: "agentic-ai", label: "Agentic AI" },
    { id: "data-engineering", label: "Data" },
    { id: "mcp-tooling", label: "MCP & APIs" },
  ];

  const filteredSystems = useMemo(
    () =>
      activeCategory === "all"
        ? systems
        : systems.filter((item) => item.category === activeCategory),
    [activeCategory, systems]
  );

  const activeProject: SystemProject | undefined =
    filteredSystems.find((p) => p.id === selectedId) || filteredSystems[0];

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    const nextList =
      catId === "all" ? systems : systems.filter((item) => item.category === catId);
    if (nextList[0]) setSelectedId(nextList[0].id);
  };

  return (
    <section id="work" className="py-24 sm:py-32 border-b border-[#0D0D0F]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Header + Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#0D0D0F]/12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium">
                Selected Engineering Work
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#0D0D0F] leading-[0.98] mt-2">
                Systems built in the open.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#0D0D0F] text-white"
                      : "bg-white text-[#52525B] border border-[#0D0D0F]/12 hover:border-[#0D0D0F] hover:text-[#0D0D0F]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Split-Screen Interactive Work Index */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 items-start">
            {/* Left: Interactive Typographic Index (5 cols) */}
            <div className="lg:col-span-5 divide-y divide-[#0D0D0F]/10 border-b border-[#0D0D0F]/10">
              {filteredSystems.map((project, idx) => {
                const isSelected = activeProject?.id === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    onMouseEnter={() => setSelectedId(project.id)}
                    className={`w-full text-left py-5 px-3 -mx-3 rounded-xl transition-all flex items-start justify-between gap-4 cursor-pointer group ${
                      isSelected ? "bg-white shadow-xs" : "hover:bg-white/60"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs pt-1 shrink-0 ${
                          isSelected ? "text-[#E8491D] font-bold" : "text-[#A1A1AA]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display font-bold text-base sm:text-lg leading-snug transition-colors ${
                            isSelected
                              ? "text-[#0D0D0F]"
                              : "text-[#3F3F46] group-hover:text-[#0D0D0F]"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="font-mono text-[11px] text-[#71717A] uppercase tracking-wider mt-1">
                          {project.category.replace("-", " ")} · {project.status}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-all ${
                        isSelected
                          ? "text-[#E8491D] translate-x-0.5 -translate-y-0.5"
                          : "text-[#A1A1AA] group-hover:text-[#0D0D0F]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Live Architecture Inspector (7 cols) */}
            {activeProject && (
              <div className="lg:col-span-7 lg:sticky lg:top-8">
                <div className="studio-surface rounded-2xl p-6 sm:p-8 space-y-6">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0D0D0F]/10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8491D] font-semibold">
                      {activeProject.category.replace("-", " ")} · {activeProject.status}
                    </span>

                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs font-semibold transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Title & System Description */}
                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0D0D0F] leading-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#52525B] leading-relaxed mt-3">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Live Visual Pipeline Flow (Right on the page — no modal required!) */}
                  {activeProject.architectureFlow && activeProject.architectureFlow.length > 0 && (
                    <div className="rounded-xl bg-[#F8F7F4] border border-[#0D0D0F]/10 p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block mb-3.5">
                        Execution Architecture
                      </span>
                      <ol className="space-y-2.5">
                        {activeProject.architectureFlow.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-3 text-xs font-mono">
                            <span className="w-5 h-5 rounded-full bg-[#0D0D0F] text-white flex items-center justify-center text-[10px] font-semibold shrink-0 mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span className="text-[#18181B] leading-snug pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Concrete Engineering Highlights */}
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-sm text-[#3F3F46] leading-relaxed">
                        <Check className="w-4 h-4 text-[#00A86B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#0D0D0F]/8">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#F8F7F4] border border-[#0D0D0F]/10 text-[11px] font-mono text-[#27272A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
