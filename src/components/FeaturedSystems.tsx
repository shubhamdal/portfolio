"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { portfolioData, SystemProject } from "@/data/portfolio";
import {
  Network,
  ChevronLeft,
  ChevronRight,
  Bot,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import ArchitectureModal from "./ArchitectureModal";
import AgentShubhamLiveDemo from "./AgentShubhamLiveDemo";
import { SegmentedControl } from "@/components/affectui/segmented-control";

export default function FeaturedSystems() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<SystemProject | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const flagshipProject = portfolioData.featuredSystems.find((item) => item.featured);
  const carouselSystems = portfolioData.featuredSystems.filter((item) => !item.featured);

  const categories = [
    { id: "all", label: "All Projects" },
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
    <section id="projects" className="py-20 border-t border-gray-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="section-heading text-2xl sm:text-3xl">Featured Projects</h2>
          <p className="text-gray-600 text-sm sm:text-base mt-4 max-w-xl mx-auto">
            Flagship personal AI systems, production lakehouses, GraphRAG engines, and open Model Context Protocol tooling.
          </p>
        </div>

        {/* Flagship Spotlight Card: AgentShubham */}
        {flagshipProject && (
          <div className="bg-gradient-to-br from-white via-white to-[#007a7a]/[0.04] rounded-2xl border-2 border-[#007a7a]/30 p-6 sm:p-8 shadow-md relative overflow-hidden mb-12">
            {/* Subtle top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#007a7a] via-[#009688] to-[#05ce91]" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-[#007a7a]/10 border border-[#007a7a]/20 text-[#007a7a] shadow-xs flex-shrink-0">
                  <Bot className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      {flagshipProject.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#007a7a] text-white shadow-2xs">
                      Personal AI
                    </span>
                  </div>
                  {flagshipProject.subtitle && (
                    <p className="text-xs sm:text-sm text-[#007a7a] font-medium mt-1">
                      {flagshipProject.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="self-start sm:self-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#007a7a]/10 text-[#007a7a] border border-[#007a7a]/20">
                  <span className="w-2 h-2 rounded-full bg-[#05ce91] animate-pulse" />
                  Flagship • {flagshipProject.status}
                </span>
              </div>
            </div>

            {/* Summary & Key Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center mt-5">
              <p className="lg:col-span-7 text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                {flagshipProject.summary}
              </p>

              <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-gray-50/90 border border-gray-200/80 text-center font-mono">
                {flagshipProject.metrics.map((m, idx) => (
                  <div key={idx}>
                    <div className="text-xs sm:text-sm font-bold text-[#007a7a]">{m.value}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5 truncate">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* State-of-the-Art Capabilities Grid */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#007a7a] mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                What Makes {flagshipProject.title} State of the Art
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {flagshipProject.highlights.map((highlight, idx) => {
                  const colonIndex = highlight.indexOf(":");
                  const hasLead = colonIndex > 0 && colonIndex < 45;
                  const lead = hasLead ? highlight.slice(0, colonIndex) : null;
                  const rest = hasLead ? highlight.slice(colonIndex + 1).trim() : highlight;

                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/85 border border-gray-100 text-xs sm:text-sm text-gray-600 leading-relaxed shadow-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#007a7a] flex-shrink-0 mt-0.5" />
                      <span>
                        {lead && (
                          <strong className="text-gray-900 font-semibold">{lead}: </strong>
                        )}
                        {rest}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive affectUI Live Preview (ThinkingLoader, ToolCallCard, DecisionInbox, IntegrationBeam) */}
            <AgentShubhamLiveDemo />

            {/* Footer: Core Stack & Architecture Blueprint Action */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mr-1">
                  Core Stack:
                </span>
                {flagshipProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white text-gray-800 text-xs font-mono font-medium border border-gray-200 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2.5 flex-shrink-0">
                {flagshipProject.github && (
                  <a
                    href={flagshipProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300 bg-white transition-colors"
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 text-gray-700 hover:border-[#007a7a] hover:text-[#007a7a] bg-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(flagshipProject)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007a7a] hover:bg-[#005959] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Architecture Blueprint</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Controls Bar: affectUI SegmentedControl & Sliding Row Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="w-full sm:w-auto overflow-x-auto">
            <SegmentedControl
              size="sm"
              aria-label="Filter projects by category"
              value={activeCategory}
              onChange={setActiveCategory}
              options={categories.map((cat) => ({
                value: cat.id,
                label: cat.label,
                count:
                  cat.id === "all"
                    ? carouselSystems.length
                    : carouselSystems.filter((item) => item.category === cat.id).length,
              }))}
            />
          </div>

          {/* Left / Right Slide Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-xs text-gray-400 hidden md:inline mr-1">
              Slide ({filteredSystems.length})
            </span>
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className={`p-2 rounded-full border transition-all ${
                canScrollLeft
                  ? "bg-white text-gray-700 border-gray-300 hover:border-[#007a7a] hover:text-[#007a7a] shadow-xs cursor-pointer"
                  : "bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed"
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
                  ? "bg-white text-gray-700 border-gray-300 hover:border-[#007a7a] hover:text-[#007a7a] shadow-xs cursor-pointer"
                  : "bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Single Horizontal Sliding Row */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredSystems.map((project) => (
            <div
              key={project.id}
              className="w-[85vw] sm:w-[380px] md:w-[420px] flex-shrink-0 snap-start bg-white rounded-xl border border-gray-200 hover:border-[#007a7a]/50 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200 group"
            >
              <div>
                {/* Category & Status */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded bg-gray-100 text-[#007a7a]">
                    {project.category.replace("-", " ").toUpperCase()}
                  </span>
                  <span className="text-[11px] text-gray-500 flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#05ce91]"></span>
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-[#007a7a] transition-colors leading-snug">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-gray-600 text-sm leading-relaxed mt-2.5 font-normal">
                  {project.summary}
                </p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-3 gap-2 my-4 p-2.5 rounded-lg bg-gray-50 border border-gray-100 text-center font-mono">
                  {project.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-xs font-bold text-[#007a7a]">{m.value}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5 truncate">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px] font-mono border border-gray-200/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Blueprint modal trigger & GitHub link */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-[#007a7a] hover:text-[#005959] transition-colors cursor-pointer"
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Architecture Blueprint</span>
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-gray-400 hover:text-gray-900 transition-colors"
                    aria-label="View source repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Blueprint Modal */}
      <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
