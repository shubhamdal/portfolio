"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  CornerDownLeft,
  Bot,
  Briefcase,
  BookOpen,
  Cpu,
  Compass,
  Mail,
  Copy,
  Check,
  Network,
  ArrowUpRight,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface QuickAnswer {
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
  actionLabel?: string;
  onAction?: () => void;
}

interface PaletteItem {
  id: string;
  group: "Ask AgentShubham" | "Jump To" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [answer, setAnswer] = useState<QuickAnswer | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setAnswer(null);
    setActiveIndex(0);
  }, []);

  const navigateTo = useCallback(
    (href: string) => {
      closePalette();
      if (href.startsWith("http")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      router.push(href);
    },
    [closePalette, router]
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  const buildAnswer = useCallback(
    (topic: "agentshubham" | "google" | "stack" | "articles" | "contact"): QuickAnswer => {
      const agent = portfolioData.featuredSystems[0];
      const googleExp = portfolioData.experience[0];

      if (topic === "agentshubham") {
        return {
          title: "AgentShubham — Flagship Personal AI",
          badge: "PERSONAL AI · INTERACTIVE PIPELINE",
          summary: agent.summary,
          bullets: agent.highlights.slice(0, 4),
          actionLabel: "Explore Live Pipeline",
          onAction: () => navigateTo("/#agent-shubham"),
        };
      }

      if (topic === "google") {
        return {
          title: `${googleExp.role} at ${googleExp.company} (${googleExp.period})`,
          badge: "GOOGLE · HYDERABAD",
          summary: googleExp.summary,
          bullets: googleExp.achievements,
          actionLabel: "Jump to Story & Career",
          onAction: () => navigateTo("/#story"),
        };
      }

      if (topic === "stack") {
        return {
          title: "Core Craft & Verified Certifications",
          badge: "STACK · 4 CREDLY BADGES",
          summary:
            "End-to-end engineering across Google Cloud lakehouses, production Agentic AI, MCP tooling, and cloud architecture.",
          bullets: [
            "Agentic AI: Google ADK, Gemini, Model Context Protocol (MCP), Memory Bank, LangGraph, GraphRAG",
            "Data & Storage: BigQuery CDC, Cloud Spanner Graph, PySpark, Dataplex, LookML",
            "Platform & Telemetry: Google Cloud Run, FastAPI, OpenTelemetry, Cloud Trace, Docker",
            `Certifications: ${portfolioData.certifications.map((c) => c.name).join(" · ")}`,
          ],
          actionLabel: "Jump to Craft & Badges",
          onAction: () => navigateTo("/#story"),
        };
      }

      if (topic === "articles") {
        return {
          title: "Published Writing on Medium",
          badge: `${portfolioData.articles.length} ARTICLES`,
          summary:
            "Practical engineering write-ups covering the Fitbit Health Dashboard, OpenTelemetry in Google ADK, and serverless BigQuery migrations.",
          bullets: portfolioData.articles.map((a) => `${a.title} (${a.date} · ${a.readTime})`),
          actionLabel: "Jump to Writing",
          onAction: () => navigateTo("/#writing"),
        };
      }

      return {
        title: "Connect with Shubham Chawla",
        badge: "HYDERABAD, INDIA",
        summary: `Direct email: ${portfolioData.personal.email}. Open to discussions around Agentic AI, distributed data platforms, and collaborations.`,
        bullets: [
          `Email: ${portfolioData.personal.email}`,
          `LinkedIn: linkedin.com/in/shubhamchawla10`,
          `Medium: medium.com/@shubu_google`,
          `GitHub: github.com/shubhamgoogle`,
        ],
        actionLabel: "Go to Contact",
        onAction: () => navigateTo("/#contact"),
      };
    },
    [navigateTo]
  );

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: "ask-agentshubham",
        group: "Ask AgentShubham",
        label: "What makes AgentShubham state of the art?",
        hint: "Memory · MCP · Safety",
        keywords: "agentshubham personal agent ai memory mcp state of the art",
        icon: <Bot className="w-4 h-4 text-[#E8491D]" />,
        run: () => setAnswer(buildAnswer("agentshubham")),
      },
      {
        id: "ask-google",
        group: "Ask AgentShubham",
        label: "What does Shubham build at Google?",
        hint: "2022 – Present",
        keywords: "google experience work role career banking lakehouse spanner",
        icon: <Sparkles className="w-4 h-4 text-[#00A86B]" />,
        run: () => setAnswer(buildAnswer("google")),
      },
      {
        id: "ask-stack",
        group: "Ask AgentShubham",
        label: "Show tech stack & certifications",
        hint: "ADK · BigQuery · 4 Badges",
        keywords: "skills stack technologies certifications gcp terraform aws credly",
        icon: <Cpu className="w-4 h-4 text-[#0D0D0F]" />,
        run: () => setAnswer(buildAnswer("stack")),
      },
      {
        id: "ask-articles",
        group: "Ask AgentShubham",
        label: "Summarize recent Medium articles",
        hint: "Fitbit · ADK · BigQuery",
        keywords: "articles writing medium fitbit blog opentelemetry hive",
        icon: <BookOpen className="w-4 h-4 text-[#0D0D0F]" />,
        run: () => setAnswer(buildAnswer("articles")),
      },
      {
        id: "nav-agent",
        group: "Jump To",
        label: "AgentShubham Interactive Pipeline",
        hint: "Live Stage",
        keywords: "agentshubham pipeline simulator trace",
        icon: <Bot className="w-4 h-4 text-[#52525B]" />,
        run: () => navigateTo("/#agent-shubham"),
      },
      {
        id: "nav-work",
        group: "Jump To",
        label: "Selected Work Index (8 Systems)",
        hint: "Split Inspector",
        keywords: "work projects systems portfolio equity mcp aml",
        icon: <Network className="w-4 h-4 text-[#52525B]" />,
        run: () => navigateTo("/#work"),
      },
      {
        id: "nav-story",
        group: "Jump To",
        label: "Career Story, Craft & Badges",
        hint: "Google · Carelon · Deloitte",
        keywords: "story experience career skills certifications badges",
        icon: <Briefcase className="w-4 h-4 text-[#52525B]" />,
        run: () => navigateTo("/#story"),
      },
      {
        id: "nav-writing",
        group: "Jump To",
        label: "Writing & Field Notes",
        hint: "Medium",
        keywords: "articles writing medium fitbit publications",
        icon: <BookOpen className="w-4 h-4 text-[#52525B]" />,
        run: () => navigateTo("/#writing"),
      },
      {
        id: "nav-beyond",
        group: "Jump To",
        label: "Beyond Code — Triathlon, Cricket & Chess",
        hint: "Offline Mode",
        keywords: "beyond code hobbies strava cricket chess travel countries",
        icon: <Compass className="w-4 h-4 text-[#E8491D]" />,
        run: () => navigateTo("/beyond-code"),
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Email copied to clipboard" : `Copy ${portfolioData.personal.email}`,
        hint: "Clipboard",
        keywords: "copy email contact address mail",
        icon: copiedEmail ? (
          <Check className="w-4 h-4 text-[#00A86B]" />
        ) : (
          <Copy className="w-4 h-4 text-[#52525B]" />
        ),
        run: copyEmail,
      },
      {
        id: "action-contact",
        group: "Actions",
        label: "Say Hi & Social Links",
        hint: "Contact",
        keywords: "contact hello email linkedin github",
        icon: <Mail className="w-4 h-4 text-[#52525B]" />,
        run: () => navigateTo("/#contact"),
      },
    ],
    [buildAnswer, copiedEmail, copyEmail, navigateTo]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const customAskHandler = useCallback(
    (q: string) => {
      const lower = q.toLowerCase();
      if (lower.includes("agent") || lower.includes("memory") || lower.includes("mcp")) {
        setAnswer(buildAnswer("agentshubham"));
      } else if (lower.includes("google") || lower.includes("work") || lower.includes("exp")) {
        setAnswer(buildAnswer("google"));
      } else if (lower.includes("article") || lower.includes("medium") || lower.includes("fitbit")) {
        setAnswer(buildAnswer("articles"));
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("reach")) {
        setAnswer(buildAnswer("contact"));
      } else {
        setAnswer(buildAnswer("stack"));
      }
    },
    [buildAnswer]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open, closePalette]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[activeIndex]) {
        filteredItems[activeIndex].run();
      } else if (query.trim()) {
        customAskHandler(query.trim());
      }
    }
  };

  if (!open) return null;

  const groups: Array<"Ask AgentShubham" | "Jump To" | "Actions"> = [
    "Ask AgentShubham",
    "Jump To",
    "Actions",
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[7vh] sm:pt-[9vh] px-4 bg-[#0A0A0C]/65 backdrop-blur-sm"
      onClick={closePalette}
      role="dialog"
      aria-modal="true"
      aria-label="Command and Quick-Ask Palette"
    >
      <div
        className="w-full max-w-2xl bg-[#F8F7F4] border border-[#0D0D0F]/15 rounded-2xl shadow-2xl overflow-hidden text-[#0D0D0F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#0D0D0F]/10 bg-white">
          <Search className="w-4 h-4 text-[#E8491D] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
              if (answer) setAnswer(null);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Ask AgentShubham anything or jump anywhere..."
            className="w-full bg-transparent text-sm sm:text-[15px] text-[#0D0D0F] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="p-1.5 rounded-md text-[#71717A] hover:text-[#0D0D0F] hover:bg-[#0D0D0F]/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {answer ? (
          <div className="p-5 space-y-3.5 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E8491D] font-medium">
                {answer.badge}
              </span>
              <button
                type="button"
                onClick={() => setAnswer(null)}
                className="text-xs font-mono text-[#71717A] hover:text-[#0D0D0F] transition-colors cursor-pointer"
              >
                ← Back
              </button>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0D0D0F] leading-tight">
                {answer.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mt-1.5">
                {answer.summary}
              </p>
            </div>

            <ul className="space-y-1.5 pt-2.5 border-t border-[#0D0D0F]/10">
              {answer.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#27272A] leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E8491D] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {answer.actionLabel && answer.onAction && (
              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={answer.onAction}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{answer.actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="max-h-[58vh] overflow-y-auto py-2">
            {filteredItems.length === 0 ? (
              <div className="px-5 py-8 text-center space-y-3">
                <p className="text-sm text-[#52525B]">No direct shortcut for &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => customAskHandler(query)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AgentShubham about &ldquo;{query}&rdquo;</span>
                </button>
              </div>
            ) : (
              groups.map((groupName) => {
                const groupItems = filteredItems.filter((item) => item.group === groupName);
                if (groupItems.length === 0) return null;

                return (
                  <div key={groupName} className="py-1.5">
                    <div className="px-5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                      {groupName}
                    </div>
                    <div>
                      {groupItems.map((item) => {
                        const globalIdx = filteredItems.findIndex((fi) => fi.id === item.id);
                        const isActive = globalIdx === activeIndex;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.run}
                            className={`w-full px-5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              isActive ? "bg-[#EFEDE8] text-[#0D0D0F]" : "text-[#27272A]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="shrink-0">{item.icon}</span>
                              <span className="text-sm font-medium truncate">{item.label}</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {item.hint && (
                                <span className="font-mono text-[11px] text-[#71717A] hidden sm:inline">
                                  {item.hint}
                                </span>
                              )}
                              {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-[#E8491D]" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        <div className="px-5 py-2.5 border-t border-[#0D0D0F]/10 bg-white flex items-center justify-between text-[11px] font-mono text-[#71717A]">
          <div className="flex items-center gap-3">
            <span>↑↓ Move</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="hidden sm:inline text-[#E8491D]">AgentShubham Index</span>
        </div>
      </div>
    </div>
  );
}
