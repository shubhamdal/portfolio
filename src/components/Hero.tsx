"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Maximize2, Sparkles, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface LiveAnswer {
  prompt: string;
  tag: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

const PRESET_PROMPTS: LiveAnswer[] = [
  {
    prompt: "What makes AgentShubham different?",
    tag: "AGENTSHUBHAM · PERSONAL AI",
    text: "Most personal assistants are stateless chat wrappers. AgentShubham pairs dual-layer persistent memory (episodic + semantic) with hierarchical multi-agent planning, native Model Context Protocol (MCP) tool servers, human-in-the-loop safety gates on write actions, and full OpenTelemetry span tracing.",
    ctaLabel: "Play with the 6-stage pipeline",
    ctaHref: "#agent-shubham",
  },
  {
    prompt: "What do you actually build at Google?",
    tag: "GOOGLE · HYDERABAD",
    text: "I partner with Tier-1 banks and global enterprises to architect high-throughput BigQuery CDC lakehouses, sub-second GraphRAG pipelines on Cloud Spanner Graph, AST-validated Database MCP servers, and OpenTelemetry observability for production LLM agents.",
    ctaLabel: "Read my career story",
    ctaHref: "#story",
  },
  {
    prompt: "Tell me about the Fitbit dashboard",
    tag: "MEDIUM · 2026 BUILD",
    text: "I got tired of squinting at Fitbit stats on a phone screen, so I built a zero-dependency, self-hosted health analytics studio using Google Health API v4, Python's standard library, 16 live streams, interactive SVG charts, and one-command Cloud Run deployment.",
    ctaLabel: "Read the Medium article",
    ctaHref:
      "https://medium.com/@shubu_google/tired-of-squinting-at-your-fitbit-data-on-a-tiny-phone-screen-4ba15f41f27d",
    external: true,
  },
  {
    prompt: "What do you do outside work?",
    tag: "OFFLINE MODE",
    text: "Early morning triathlon swim-bike-run blocks tracked on Strava, competitive weekend cricket leagues on CricHeroes, blitz chess on Chess.com (@shubhamdal), and exploring 11 countries across 4 continents.",
    ctaLabel: "Explore Beyond Code",
    ctaHref: "/beyond-code",
  },
];

function matchFreeformPrompt(input: string): LiveAnswer {
  const q = input.toLowerCase();
  if (q.includes("agent") || q.includes("memory") || q.includes("mcp") || q.includes("state")) {
    return { ...PRESET_PROMPTS[0], prompt: input };
  }
  if (q.includes("google") || q.includes("job") || q.includes("bank") || q.includes("work") || q.includes("career")) {
    return { ...PRESET_PROMPTS[1], prompt: input };
  }
  if (q.includes("fitbit") || q.includes("health") || q.includes("article") || q.includes("medium") || q.includes("blog")) {
    return { ...PRESET_PROMPTS[2], prompt: input };
  }
  if (q.includes("hobby") || q.includes("triathlon") || q.includes("cricket") || q.includes("chess") || q.includes("travel") || q.includes("outside")) {
    return { ...PRESET_PROMPTS[3], prompt: input };
  }
  return {
    prompt: input,
    tag: "SHUBHAM · SNAPSHOT",
    text: "Shubham Chawla is an AI & Data Engineer at Google in Hyderabad building AgentShubham, open-source MCP database toolboxes, equity research agents on Google ADK, and large-scale BigQuery & Cloud Spanner architectures.",
    ctaLabel: "Browse all 8 systems",
    ctaHref: "#work",
  };
}

export default function Hero() {
  const [showImageModal, setShowImageModal] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [activeAnswer, setActiveAnswer] = useState<LiveAnswer | null>(null);
  const [streamedText, setStreamedText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const triggerAnswer = (ans: LiveAnswer) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setActiveAnswer(ans);
    setInputValue(ans.prompt);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStreamedText(ans.text);
      setIsStreaming(false);
      return;
    }

    setStreamedText("");
    setIsStreaming(true);
    const words = ans.text.split(" ");
    let idx = 0;

    timerRef.current = setInterval(() => {
      idx += 2;
      if (idx >= words.length) {
        setStreamedText(ans.text);
        setIsStreaming(false);
        if (timerRef.current) clearInterval(timerRef.current);
      } else {
        setStreamedText(words.slice(0, idx).join(" "));
      }
    }, 26);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      triggerAnswer(PRESET_PROMPTS[0]);
      return;
    }
    triggerAnswer(matchFreeformPrompt(trimmed));
  };

  return (
    <section id="hero" className="relative pt-8 sm:pt-12 pb-20 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Kinetic Full-Width Poster Headline with Inline Tilted Portrait */}
        <div className="space-y-1.5">
          <h1 className="font-display font-bold text-[2.5rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem] leading-[0.98] text-[#0D0D0F] tracking-[-0.04em]">
            <span className="inline-flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5">
              <span>Shubham</span>
              <button
                type="button"
                onClick={() => setShowImageModal(true)}
                aria-label="Expand portrait of Shubham Chawla at Google Hyderabad"
                title="Click to view full portrait"
                className="relative inline-block align-middle w-[3.4rem] h-[2.2rem] sm:w-[5rem] sm:h-[3.2rem] md:w-[6rem] md:h-[3.75rem] lg:w-[6.75rem] lg:h-[4.2rem] rounded-full overflow-hidden border-2 border-[#0D0D0F] -rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 shadow-[0_12px_28px_-10px_rgba(13,13,15,0.45)] group cursor-pointer bg-[#EFEDE8] shrink-0"
              >
                <Image
                  src={portfolioData.personal.avatar || "/profile.jpg"}
                  alt="Shubham Chawla at Google Hyderabad"
                  fill
                  sizes="120px"
                  className="object-cover object-[56%_56%] scale-[2.25]"
                  priority
                />
                <span className="absolute inset-0 bg-[#0D0D0F]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </span>
              </button>
              <span>Chawla</span>
            </span>
            <span className="block mt-1 text-[#52525B] font-semibold">
              builds agents that{" "}
              <span className="text-[#E8491D] font-bold">think</span>,
            </span>
            <span className="block text-[#0D0D0F]">
              pipelines that don&apos;t blink.
            </span>
          </h1>
        </div>

        {/* Crisp Human Sub-Row (No Filler Stats!) */}
        <div className="mt-7 sm:mt-9 pt-6 border-t border-[#0D0D0F]/12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <p className="lg:col-span-7 text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-2xl">
            AI &amp; Data Engineer at <strong className="text-[#0D0D0F] font-semibold">Google</strong>{" "}
            in Hyderabad. Creator of{" "}
            <strong className="text-[#0D0D0F] font-semibold">AgentShubham</strong>, open Model Context
            Protocol servers, and cloud lakehouses—and offline, chasing triathlons, cricket matches,
            and chess endgames.
          </p>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-2">
            <a
              href="#agent-shubham"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Meet AgentShubham</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-[#0D0D0F]/15 hover:border-[#0D0D0F] text-[#0D0D0F] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-[#0D0D0F]/15 hover:border-[#0D0D0F] text-[#0D0D0F] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Live Hero Prompt Console — Talk to AgentShubham Right Here */}
        <div className="mt-7 sm:mt-8">
          <div className="studio-surface rounded-2xl p-3 sm:p-4 max-w-4xl">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0D0D0F] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#E8491D]" />
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask AgentShubham about my work, Google projects, or Fitbit build..."
                aria-label="Ask AgentShubham a question"
                className="w-full bg-transparent text-sm sm:text-base text-[#0D0D0F] placeholder:text-[#71717A] focus:outline-none py-1.5"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8491D] hover:bg-[#C93A12] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                <span>Ask</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Preset Live Prompt Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-[#0D0D0F]/8">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] mr-1">
                Try asking:
              </span>
              {PRESET_PROMPTS.map((preset) => {
                const isSelected = activeAnswer?.prompt === preset.prompt;
                return (
                  <button
                    key={preset.prompt}
                    type="button"
                    onClick={() => triggerAnswer(preset)}
                    className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0D0D0F] text-white font-medium"
                        : "bg-[#F8F7F4] text-[#3F3F46] hover:bg-[#EFEDE8] hover:text-[#0D0D0F] border border-[#0D0D0F]/10"
                    }`}
                  >
                    {preset.prompt}
                  </button>
                );
              })}
            </div>

            {/* Live Streamed Answer Panel */}
            {activeAnswer && (
              <div className="mt-4 p-4 sm:p-5 rounded-xl bg-[#0A0A0C] text-[#F8F7F4] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8491D]">
                    {activeAnswer.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAnswer(null);
                      setInputValue("");
                    }}
                    className="text-[11px] font-mono text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                  >
                    Clear ×
                  </button>
                </div>

                <p className="text-sm sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                  {streamedText}
                  {isStreaming && (
                    <span className="inline-block w-1.5 h-4 bg-[#E8491D] ml-1 align-middle animate-caret" />
                  )}
                </p>

                {!isStreaming && (
                  <div className="pt-1">
                    {activeAnswer.external ? (
                      <a
                        href={activeAnswer.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00A86B] hover:text-white transition-colors"
                      >
                        <span>{activeAnswer.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : activeAnswer.ctaHref.startsWith("/") ? (
                      <Link
                        href={activeAnswer.ctaHref}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00A86B] hover:text-white transition-colors"
                      >
                        <span>{activeAnswer.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={activeAnswer.ctaHref}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00A86B] hover:text-white transition-colors"
                      >
                        <span>{activeAnswer.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Portrait Lightbox Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#0A0A0C]/85 backdrop-blur-sm"
          onClick={() => setShowImageModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full size portrait of Shubham Chawla"
        >
          <div
            className="relative max-w-lg w-full bg-[#F8F7F4] rounded-2xl overflow-hidden shadow-2xl border border-[#0D0D0F]/15 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowImageModal(false)}
              className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-[#0A0A0C]/75 hover:bg-[#0A0A0C] text-white transition-colors cursor-pointer"
              aria-label="Close portrait lightbox"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full aspect-[4/5] bg-[#0A0A0C]">
              <Image
                src={portfolioData.personal.avatar || "/profile.jpg"}
                alt="Shubham Chawla at Google Hyderabad"
                fill
                sizes="(max-width: 768px) 95vw, 512px"
                className="object-contain"
                priority
              />
            </div>

            <div className="px-5 py-4 bg-white border-t border-[#0D0D0F]/10 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-lg text-[#0D0D0F] leading-tight">
                  {portfolioData.personal.name}
                </h4>
                <p className="font-mono text-[11px] text-[#E8491D] uppercase tracking-wider mt-0.5">
                  Google · Hyderabad
                </p>
              </div>
              <span className="font-mono text-xs text-[#71717A]">17.3850° N</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
