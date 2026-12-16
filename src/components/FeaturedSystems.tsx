"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { portfolioData, SystemProject } from "@/data/portfolio";
import { Network, ChevronLeft, ChevronRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import ArchitectureModal from "./ArchitectureModal";
import Reveal from "@/components/Reveal";

export default function FeaturedSystems() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<SystemProject | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const flagshipProject = portfolioData.featuredSystems.find((item) => item.featured);
  const carouselSystems = portfolioData.featuredSystems.filter((item) => !item.featured);

  const categories = [
    { id: "all", label: "All Systems" },
    { id: "agentic-ai", label: "Agentic AI & GraphRAG" },
    { id: "data-engineering", label: "Data Engineering & CDC" },
    { id: "mcp-tooling", label: "MCP & API Services" },
  ];

  const filteredSystems =
    activeCategory === "all"
      ? carouselSystems
      : carouselSystems.filter((item) => item.category === activeCategory);

  const updateScrollButtons = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({ left: 0, behavior: "smooth" });
    const timer = setTimeout(updateScrollButtons, 150);
    return () => clearTimeout(timer);
  }, [activeCategory, updateScrollButtons]);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  // Listen for Cmd+K blueprint launch events
  useEffect(() => {
    const onOpenBlueprint = (e: Event) => {
      const custom = e as CustomEvent<{ id?: string }>;
      const targetId = custom.detail?.id;
      const found = portfolioData.featuredSystems.find((p) => p.id === targetId);
      if (found) setSelectedProject(found);
    };
    window.addEventListener("open-project-blueprint", onOpenBlueprint);
    return () => window.removeEventListener("open-project-blueprint", onOpenBlueprint);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollAmount = 440;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="py-24 border-t border-[#121314]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-6">
              <p className="editorial-kicker">02 / Featured Work</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#121314] leading-[1.02] mt-2">
                Autonomous agents &amp;{" "}
                <span className="italic text-[#0F5C52]">distributed systems.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="text-sm sm:text-base text-[#57534E] max-w-md lg:ml-auto leading-relaxed">
                From flagship personal AI infrastructure to open Model Context Protocol servers and
                high-throughput cloud lakehouses.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Flagship Obsidian Contrast Showcase: AgentShubham */}
        {flagshipProject && (
          <Reveal delayMs={60}>
            <div className="obsidian-stage rounded-2xl border border-[#121314]/15 p-7 sm:p-10 lg:p-12 shadow-[0_30px_70px_-30px_rgba(17,19,21,0.45)] mb-16">
              {/* Top Row: Identity & 3 Architectural Specs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-[#F5F2EB]/12 items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
                    <span className="text-[#58C4B0]">Flagship System</span>
                    <span className="text-[#F5F2EB]/25">/</span>
                    <span className="text-[#D98A6C]">Personal AI</span>
                    <span className="text-[#F5F2EB]/25">/</span>
                    <span className="text-[#F5F2EB]/70">{flagshipProject.status}</span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F5F2EB] leading-[0.98]">
                    {flagshipProject.title}
                  </h3>

                  {flagshipProject.subtitle && (
                    <p className="text-sm sm:text-base text-[#C6C1B7] font-normal">
                      {flagshipProject.subtitle}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5 grid grid-cols-3 divide-x divide-[#F5F2EB]/12 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#F5F2EB]/12">
                  {flagshipProject.metrics.map((m, idx) => (
                    <div key={idx} className={idx === 0 ? "pr-4" : idx === 1 ? "px-4" : "pl-4"}>
                      <div className="font-display text-xl sm:text-2xl text-[#F5F2EB] leading-tight">
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#9A958C] mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial Summary */}
              <p className="text-base sm:text-lg text-[#E5E0D6] leading-[1.7] max-w-3xl py-7">
                {flagshipProject.summary}
              </p>

              {/* Hairline-Divided 2x2 State-of-the-Art Pillars (Zero Over-Nested Boxes) */}
              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#F5F2EB]/12">
                {flagshipProject.highlights.map((highlight, idx) => {
                  const colonIndex = highlight.indexOf(":");
                  const hasLead = colonIndex > 0 && colonIndex < 45;
                  const lead = hasLead ? highlight.slice(0, colonIndex) : null;
                  const rest = hasLead ? highlight.slice(colonIndex + 1).trim() : highlight;

                  return (
                    <div
                      key={idx}
                      className={`py-5 sm:py-6 ${
                        idx % 2 === 0 ? "md:pr-8 md:border-r md:border-[#F5F2EB]/10" : "md:pl-8"
                      } ${idx >= 2 ? "border-t border-[#F5F2EB]/10" : ""} ${
                        idx === 1 ? "border-t md:border-t-0 border-[#F5F2EB]/10" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono text-[11px] text-[#58C4B0] pt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-[#B8B3A9] leading-[1.7]">
                          {lead && (
                            <strong className="text-[#F5F2EB] font-semibold block mb-1">
                              {lead}
                            </strong>
                          )}
                          {rest}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer: Stack & Blueprint Trigger */}
              <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-[#A6A198]">
                  <span className="text-[#78736A] uppercase tracking-wider text-[10px]">
                    Stack
                  </span>
                  {flagshipProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span className="text-[#E5E0D6]">{tech}</span>
                      {idx < flagshipProject.stack.length - 1 && (
                        <span className="text-[#F5F2EB]/20">·</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {flagshipProject.github && (
                    <a
                      href={flagshipProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg border border-[#F5F2EB]/15 text-[#E5E0D6] hover:border-[#F5F2EB]/40 transition-colors"
                      aria-label="View AgentShubham source repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {flagshipProject.link && (
                    <a
                      href={flagshipProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#F5F2EB]/20 text-[#F5F2EB] hover:bg-[#F5F2EB]/10 text-xs font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(flagshipProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5F2EB] hover:bg-[#58C4B0] text-[#111315] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Network className="w-3.5 h-3.5" />
                    <span>Inspect Architecture Blueprint</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Selected Open Source & Enterprise Systems */}
        <Reveal delayMs={100}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-7 border-b border-[#121314]/12">
            {/* Editorial Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#121314] text-[#F5F2EB]"
                      : "text-[#57534E] hover:text-[#121314] hover:bg-[#ECE7DC]/70"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <span className="font-mono text-[11px] text-[#78736A] mr-1">
                {filteredSystems.length} Systems
              </span>
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll projects left"
                className={`p-2 rounded-full border transition-all ${
                  canScrollLeft
                    ? "bg-[#FCFBF8] text-[#121314] border-[#121314]/20 hover:border-[#0F5C52] hover:text-[#0F5C52] cursor-pointer"
                    : "bg-transparent text-[#121314]/25 border-[#121314]/10 cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                aria-label="Scroll projects right"
                className={`p-2 rounded-full border transition-all ${
                  canScrollRight
                    ? "bg-[#FCFBF8] text-[#121314] border-[#121314]/20 hover:border-[#0F5C52] hover:text-[#0F5C52] cursor-pointer"
                    : "bg-transparent text-[#121314]/25 border-[#121314]/10 cursor-not-allowed"
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Editorial Cards Row */}
          <div
            ref={scrollContainerRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 pt-1 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredSystems.map((project, index) => (
              <article
                key={project.id}
                className="atelier-card w-[85vw] sm:w-[390px] md:w-[415px] flex-shrink-0 snap-start rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  {/* Meta Header */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#121314]/8 font-mono text-[11px]">
                    <span className="text-[#0F5C52] uppercase tracking-wider font-medium">
                      0{index + 1} · {project.category.replace("-", " ")}
                    </span>
                    <span className="text-[#78736A]">{project.status}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#121314] group-hover:text-[#0F5C52] transition-colors leading-snug tracking-tight">
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-sm text-[#57534E] leading-relaxed mt-3">
                    {project.summary}
                  </p>

                  {/* Hairline Metrics Strip */}
                  <div className="grid grid-cols-3 divide-x divide-[#121314]/10 my-5 py-3 border-y border-[#121314]/8 text-center font-mono">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="px-1.5">
                        <div className="text-xs font-semibold text-[#121314]">{m.value}</div>
                        <div className="text-[10px] text-[#78736A] mt-0.5 truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Clean Stack Row */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#F5F2EB] text-[#4A4742] text-[11px] font-mono border border-[#121314]/8"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-[#121314]/8 flex items-center justify-between text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-[#0F5C52] hover:text-[#121314] transition-colors cursor-pointer"
                  >
                    <Network className="w-3.5 h-3.5" />
                    <span>Architecture Blueprint</span>
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#78736A] hover:text-[#121314] transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Architecture Blueprint Modal */}
      <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
