"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Maximize2, Search, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { openCommandPalette } from "@/components/CommandPalette";

export default function Hero() {
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowImageModal(false);
    };
    if (showImageModal) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showImageModal]);

  const editorialMetrics = [
    { value: "10+ yrs", label: "Distributed Systems" },
    { value: "Google", label: "AI & Data Engineer" },
    { value: "Multi-TB+", label: "Lakehouse Scale" },
    { value: "ADK · MCP", label: "Production Agents" },
  ];

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-24 overflow-hidden">
      {/* Subtle warm editorial wash in upper right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[46vw] h-[42vw] max-w-[640px] max-h-[580px] rounded-full opacity-45 blur-3xl -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(15, 92, 82, 0.14) 0%, rgba(184, 93, 59, 0.08) 52%, transparent 72%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Sculptural Editorial Typography (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="editorial-kicker">
              AI &amp; Data Engineer · Google · Hyderabad, India
            </p>

            <h1 className="font-display text-[3.5rem] sm:text-[4.75rem] lg:text-[5.5rem] text-[#121314] leading-[0.94] tracking-[-0.03em]">
              Shubham Chawla
            </h1>

            <p className="text-xl sm:text-2xl lg:text-[1.65rem] text-[#292724] leading-[1.38] font-normal max-w-2xl">
              Architecting{" "}
              <span className="font-display italic text-[#0F5C52] text-[1.14em]">
                multi-terabyte lakehouses
              </span>{" "}
              and{" "}
              <span className="font-display italic text-[#B85D3B] text-[1.14em]">
                autonomous AI agents
              </span>{" "}
              for global financial institutions and personal intelligence.
            </p>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl">
              Creator of <strong className="text-[#121314] font-semibold">AgentShubham</strong>,
              enterprise Model Context Protocol suites, and sub-second GraphRAG platforms built on
              Google Cloud.
            </p>

            {/* Primary Editorial Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 bg-[#121314] hover:bg-[#0F5C52] text-[#F5F2EB] px-6 py-3 rounded-lg font-medium text-sm transition-colors shadow-[0_6px_18px_-8px_rgba(18,19,20,0.5)]"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex items-center gap-2.5 bg-[#FCFBF8] hover:bg-[#ECE7DC]/70 text-[#121314] border border-[#121314]/15 hover:border-[#121314]/30 px-5 py-3 rounded-lg font-medium text-sm transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#0F5C52]" />
                <span>Quick-Ask</span>
                <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[#ECE7DC] text-[#57534E]">
                  ⌘K
                </kbd>
              </button>

              <a
                href="#contact"
                className="editorial-link text-sm font-medium text-[#4A4742] hover:text-[#0F5C52] px-2 py-2 gap-1"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Minimal Hairline Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-8 mt-4 border-t border-[#121314]/12">
              {editorialMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl sm:text-[1.75rem] text-[#121314] leading-none">
                    {metric.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#78736A] uppercase tracking-wider mt-1.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Matted Museum-Frame Portrait Composition (5 cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-md bg-[#FCFBF8] p-3.5 sm:p-4 rounded-2xl border border-[#121314]/12 shadow-[0_24px_50px_-24px_rgba(18,19,20,0.22)]">
              <button
                type="button"
                onClick={() => setShowImageModal(true)}
                className="relative block w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#ECE7DC] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F5C52] focus:ring-offset-2 focus:ring-offset-[#FCFBF8]"
                aria-label="Open full-size portrait of Shubham Chawla"
              >
                <Image
                  src={portfolioData.personal.avatar || "/profile.jpg"}
                  alt={`${portfolioData.personal.name} at Google Hyderabad`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="object-cover object-[center_28%] group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCFBF8]/92 backdrop-blur-sm text-[#121314] text-[11px] font-mono font-medium shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3 text-[#0F5C52]" />
                  <span>Expand</span>
                </div>
              </button>

              <figcaption className="pt-3.5 px-1 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#121314]">
                    Google · Hyderabad
                  </div>
                  <div className="font-mono text-[11px] text-[#78736A] mt-0.5">
                    17.3850° N, 78.4867° E
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#0F5C52] tracking-wider uppercase">
                  Fig. 01
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Portrait Lightbox Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#111315]/80 backdrop-blur-sm"
          onClick={() => setShowImageModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full size portrait"
        >
          <div
            className="relative max-w-lg w-full bg-[#FCFBF8] rounded-2xl overflow-hidden shadow-2xl border border-[#121314]/15 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowImageModal(false)}
              className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-[#111315]/70 hover:bg-[#111315] text-[#F5F2EB] backdrop-blur-sm transition-colors cursor-pointer"
              aria-label="Close portrait lightbox"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full aspect-[4/5] bg-[#111315]">
              <Image
                src={portfolioData.personal.avatar || "/profile.jpg"}
                alt={`${portfolioData.personal.name} at Google Hyderabad`}
                fill
                sizes="(max-width: 768px) 95vw, 512px"
                className="object-contain"
                priority
              />
            </div>

            <div className="px-5 py-4 bg-[#FCFBF8] border-t border-[#121314]/10 flex items-center justify-between">
              <div>
                <h4 className="font-display text-xl text-[#121314] leading-tight">
                  {portfolioData.personal.name}
                </h4>
                <p className="font-mono text-[11px] text-[#0F5C52] uppercase tracking-wider mt-0.5">
                  {portfolioData.personal.statusBadge}
                </p>
              </div>
              <span className="font-mono text-xs text-[#78736A]">Hyderabad, IN</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
