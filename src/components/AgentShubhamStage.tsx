"use client";

import { useEffect, useState } from "react";
import { Play, Pause, ArrowRight, Terminal } from "lucide-react";
import Reveal from "@/components/Reveal";

interface PipelineStage {
  step: string;
  title: string;
  shortLabel: string;
  headline: string;
  detail: string;
  guarantee: string;
  spanName: string;
  latency: string;
  traceLines: string[];
}

const STAGES: PipelineStage[] = [
  {
    step: "01",
    title: "Multi-Channel Intake",
    shortLabel: "Intake",
    headline: "One agent brain across chat, voice, webhooks, and scheduled triggers.",
    detail:
      "Requests enter through a normalized event envelope whether triggered by an interactive message, a morning briefing schedule, or a real-time webhook from health or portfolio trackers.",
    guarantee: "Unified session routing with zero channel-specific prompt hacks.",
    spanName: "agent.intake.normalize",
    latency: "6ms",
    traceLines: [
      `{ "trigger": "interactive_chat", "channel": "web",`,
      `  "intent_class": "multi_step_goal",`,
      `  "session_id": "sess_shubham_0419" }`,
    ],
  },
  {
    step: "02",
    title: "Dual-Layer Memory Recall",
    shortLabel: "Memory",
    headline: "Episodic + semantic memory that compounds across weeks, not just one tab.",
    detail:
      "Before reasoning starts, AgentShubham hydrates rolling short-term session state alongside retrieved long-term preferences, prior decisions, and domain facts from its persistent Memory Bank.",
    guarantee: "Never asks you to repeat context, goals, or working style.",
    spanName: "memory.hybrid_recall",
    latency: "18ms",
    traceLines: [
      `{ "episodic_hits": 4, "semantic_facts": 7,`,
      `  "recalled": ["prefers_concise_diffs", "active_repo:portfolio"],`,
      `  "relevance_min": 0.89 }`,
    ],
  },
  {
    step: "03",
    title: "Supervisor Planning",
    shortLabel: "Plan",
    headline: "Hierarchical decomposition on Google ADK & Gemini.",
    detail:
      "A supervisor agent breaks ambiguous goals into a typed execution graph—deciding which steps can run concurrently, which specialist sub-agent owns each branch, and what completion looks like.",
    guarantee: "Structured DAG planning instead of runaway unconstrained loops.",
    spanName: "adk.supervisor.plan",
    latency: "210ms",
    traceLines: [
      `{ "model": "gemini-2.5-pro", "plan_nodes": 3,`,
      `  "parallel_branches": ["research_subagent", "mcp_workspace"],`,
      `  "confidence": 0.96 }`,
    ],
  },
  {
    step: "04",
    title: "Parallel MCP Tool Fan-Out",
    shortLabel: "MCP Tools",
    headline: "Modular Model Context Protocol servers executed concurrently.",
    detail:
      "Specialist sub-agents invoke isolated MCP servers across GitHub, Google Calendar, Gmail, financial feeds, and structured databases—strictly scoped to least-privilege tool contracts.",
    guarantee: "Plug in a new domain tool without rewriting core agent logic.",
    spanName: "mcp.fanout.execute",
    latency: "142ms",
    traceLines: [
      `[PARALLEL] mcp.calendar.list_events   -> 200 OK (41ms)`,
      `[PARALLEL] mcp.github.inspect_pr      -> 200 OK (88ms)`,
      `[PARALLEL] mcp.finance.fetch_signals  -> 200 OK (134ms)`,
    ],
  },
  {
    step: "05",
    title: "Policy & Human-in-the-Loop Gate",
    shortLabel: "Safety Gate",
    headline: "Autonomous by default on reads, explicitly gated on external writes.",
    detail:
      "Deterministic policy rules inspect every mutating tool call—AST-validating queries and pausing for explicit human confirmation before sending emails, merging code, or modifying external state.",
    guarantee: "Zero silent side-effects or destructive tool executions.",
    spanName: "policy.guardrail.evaluate",
    latency: "4ms",
    traceLines: [
      `{ "action_type": "external_write", "ast_check": "PASS",`,
      `  "policy": "require_explicit_approval",`,
      `  "status": "AWAITING_USER_CONFIRM" }`,
    ],
  },
  {
    step: "06",
    title: "Synthesis, Learning & Telemetry",
    shortLabel: "Trace & Learn",
    headline: "Grounded response synthesis with OpenTelemetry trace capture.",
    detail:
      "Results are synthesized with source attribution, durable preferences are distilled back into long-term memory asynchronously, and every token, latency span, and tool outcome ships to OpenTelemetry.",
    guarantee: "Full end-to-end observability into why the agent made every call.",
    spanName: "otel.trace.flush",
    latency: "3ms",
    traceLines: [
      `{ "trace_id": "9f2c8b14e0a7", "total_spans": 9,`,
      `  "memory_delta": "+2 durable facts consolidated",`,
      `  "eval_faithfulness": 0.98 }`,
    ],
  },
];

const AGENT_STACK = [
  "Google ADK",
  "Gemini",
  "Model Context Protocol",
  "Memory Bank",
  "LangGraph",
  "FastAPI",
  "Cloud Run",
  "OpenTelemetry",
];

export default function AgentShubhamStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 3400);
    return () => clearInterval(id);
  }, [autoPlay]);

  const current = STAGES[activeIndex];

  return (
    <section id="agent-shubham" className="jet-stage py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-[#E8491D]">Flagship Build</span>
                <span className="text-white/25">/</span>
                <span className="text-[#00A86B]">Personal AI Operating System</span>
              </div>

              <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.5rem] text-[#F8F7F4] leading-[0.95]">
                AgentShubham
              </h2>

              <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
                My state-of-the-art personal AI agent—engineered from scratch to move past stateless
                chat into persistent memory, parallel MCP execution, safe autonomy, and full trace
                observability.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end items-center gap-3">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-medium border transition-all cursor-pointer ${
                  autoPlay
                    ? "bg-[#E8491D] text-white border-[#E8491D]"
                    : "bg-white/5 text-[#F8F7F4] border-white/15 hover:border-white/40"
                }`}
              >
                {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoPlay ? "Pause Walkthrough" : "Auto-Play Pipeline"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex((prev) => (prev + 1) % STAGES.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono font-medium bg-white text-[#0A0A0C] hover:bg-[#00A86B] hover:text-white transition-colors cursor-pointer"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive 6-Stage Pipeline Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
            {/* Left: Clickable 6-Step Rail */}
            <div className="lg:col-span-5 space-y-1.5" role="tablist" aria-label="AgentShubham execution stages">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      isActive
                        ? "bg-white/10 border-white/25 text-white"
                        : "bg-transparent border-transparent text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          isActive ? "text-[#E8491D] font-semibold" : "text-[#52525B]"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold truncate">
                        {stage.title}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] shrink-0 ${
                        isActive ? "text-[#00A86B]" : "text-[#52525B]"
                      }`}
                    >
                      {stage.latency}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Execution & Telemetry Inspector */}
            <div className="lg:col-span-7 bg-[#141417] border border-white/12 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-[#E8491D] font-semibold">STAGE {current.step}</span>
                  <span className="text-white/25">/</span>
                  <span className="text-[#D4D4D8]">{current.title}</span>
                </div>
                <span className="font-mono text-[11px] text-[#00A86B] bg-[#00A86B]/12 px-2.5 py-0.5 rounded-full">
                  {current.spanName} · {current.latency}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                  {current.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {current.detail}
                </p>
              </div>

              {/* Architectural Guarantee Callout */}
              <div className="pl-4 border-l-2 border-[#E8491D] py-0.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] block mb-1">
                  Why it matters
                </span>
                <p className="text-xs sm:text-sm text-[#F8F7F4] font-medium">
                  {current.guarantee}
                </p>
              </div>

              {/* Simulated Live Span Telemetry Console */}
              <div className="rounded-xl bg-[#0A0A0C] border border-white/10 p-4 font-mono text-xs space-y-2 overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#71717A] pb-2 border-b border-white/8">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#00A86B]" />
                    <span>OpenTelemetry Span Payload</span>
                  </span>
                  <span>OK · {current.latency}</span>
                </div>
                <div className="space-y-1 text-[#D4D4D8] leading-relaxed">
                  {current.traceLines.map((line, i) => (
                    <div key={i} className="whitespace-pre">
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Bar across 6 Stages */}
              <div className="grid grid-cols-6 gap-1.5 pt-1">
                {STAGES.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Jump to stage ${s.step}: ${s.title}`}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`h-1 rounded-full transition-all cursor-pointer ${
                      idx <= activeIndex ? "bg-[#E8491D]" : "bg-white/15 hover:bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Clean Inline Stack Bar */}
          <div className="mt-12 pt-7 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#A1A1AA]">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Engineered With
            </span>
            {AGENT_STACK.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-4">
                <span className="text-[#F8F7F4]">{tech}</span>
                {idx < AGENT_STACK.length - 1 && <span className="text-white/20">·</span>}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
