"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  Brain,
  Calendar,
  Cpu,
  Database,
  GitBranch,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ThinkingLoader } from "@/components/affectui/thinking-loader";
import { ToolCallCard, ToolCallGroup } from "@/components/affectui/tool-call-card";
import { DecisionInbox, type Decision } from "@/components/affectui/decision-inbox";
import { SegmentedControl } from "@/components/affectui/segmented-control";
import { IntegrationBeam, type BeamTool } from "@/components/affectui/integration-beam";

type DemoTab = "run" | "approvals" | "topology";

const INITIAL_DECISIONS: Decision[] = [
  {
    id: "deploy-brief",
    title: "Publish morning equity & health brief",
    detail: "AgentShubham synthesized NSE/BSE signals + Fitbit recovery score. Ready to push to your daily digest.",
    primary: "Approve & Send",
    secondary: "Keep Draft",
  },
  {
    id: "merge-pr",
    title: "Open follow-up PR on shubhamdal/portfolio",
    detail: "Passed Next.js build & ESLint locally. External GitHub write requires human-in-the-loop sign-off.",
    primary: "Allow Write",
    secondary: "Hold",
    collapsed: true,
  },
];

const BEAM_LEFT: BeamTool[] = [
  {
    name: "Memory Bank",
    logo: <Brain className="w-6 h-6 text-[#007a7a]" />,
  },
  {
    name: "Google ADK",
    logo: <Cpu className="w-6 h-6 text-[#111827]" />,
  },
  {
    name: "Calendar & Mail",
    logo: <Calendar className="w-6 h-6 text-[#007a7a]" />,
  },
];

const BEAM_RIGHT: BeamTool[] = [
  {
    name: "GitHub MCP",
    logo: <GitBranch className="w-6 h-6 text-[#111827]" />,
  },
  {
    name: "BigQuery & Finance",
    logo: <Database className="w-6 h-6 text-[#007a7a]" />,
  },
  {
    name: "OpenTelemetry",
    logo: <Activity className="w-6 h-6 text-[#059669]" />,
  },
];

export default function AgentShubhamLiveDemo() {
  const [tab, setTab] = useState<DemoTab>("run");
  const [runCycle, setRunCycle] = useState(0);
  const [runDone, setRunDone] = useState(true);
  const [inboxKey, setInboxKey] = useState(0);
  const [decidedCount, setDecidedCount] = useState(0);

  useEffect(() => {
    if (runCycle === 0) return;
    const timer = window.setTimeout(() => {
      setRunDone(true);
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [runCycle]);

  const replayRun = () => {
    setRunDone(false);
    setRunCycle((c) => c + 1);
  };

  return (
    <div className="mt-6 rounded-xl bg-gray-50/90 border border-gray-200/80 p-4 sm:p-5">
      {/* Demo Header + affectUI SegmentedControl */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200/80">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#007a7a]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#007a7a]">
            Interactive Agent Preview
          </span>
        </div>

        <SegmentedControl<DemoTab>
          size="sm"
          aria-label="AgentShubham interactive preview tabs"
          value={tab}
          onChange={setTab}
          options={[
            { value: "run", label: "Live Run", icon: <Terminal className="w-3.5 h-3.5" /> },
            {
              value: "approvals",
              label: "Safety Gate",
              icon: <ShieldCheck className="w-3.5 h-3.5" />,
              count: Math.max(0, INITIAL_DECISIONS.length - decidedCount),
            },
            { value: "topology", label: "MCP Topology", icon: <Activity className="w-3.5 h-3.5" /> },
          ]}
        />
      </div>

      {/* Tab 1: Live ThinkingLoader + Expandable ToolCallCards */}
      {tab === "run" && (
        <div className="pt-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ThinkingLoader
              key={runCycle}
              size="sm"
              phases={[
                "Recalling episodic memory",
                "Planning DAG on Google ADK",
                "Running 3 MCP tools in parallel",
                "Checking write guardrails",
              ]}
              interval={850}
              done={runDone}
              doneLabel="Completed 3 MCP tool calls · 0.31s"
            />

            <button
              type="button"
              onClick={replayRun}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-gray-600 hover:text-[#007a7a] bg-white border border-gray-200 hover:border-[#007a7a]/40 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay run</span>
            </button>
          </div>

          <ToolCallGroup
            defaultOpen
            label="Executed 3 parallel MCP tools"
            runningLabel="Running MCP fan-out"
            duration={312}
            className="max-w-none"
          >
            <ToolCallCard
              name="memory.hybrid_recall"
              summary="Hydrated 4 episodic decisions & 7 semantic facts from Memory Bank"
              icon={<Brain className="w-3.5 h-3.5 text-[#007a7a]" />}
              status={runDone ? "success" : "running"}
              duration={18}
              args={{
                query: "portfolio updates & morning briefing context",
                layers: ["episodic", "semantic"],
                top_k: 10,
              }}
              result={{
                episodic_hits: 4,
                semantic_facts: 7,
                active_repo: "shubhamdal/portfolio",
                timezone: "Asia/Kolkata",
              }}
            />

            <ToolCallCard
              name="mcp.github.inspect_repo"
              summary="Verified open PRs and latest main commit on shubhamdal/portfolio"
              icon={<GitBranch className="w-3.5 h-3.5 text-[#111827]" />}
              status={runDone ? "success" : "running"}
              duration={146}
              args={{
                repository: "shubhamdal/portfolio",
                checks: ["open_prs", "default_branch_status"],
              }}
              result={{
                branch: "main",
                status: "clean",
                deployment: "vercel:ready",
              }}
            />

            <ToolCallCard
              name="otel.span.evaluate"
              summary="Logged 9 spans to Cloud Trace with faithfulness score 0.98"
              icon={<Activity className="w-3.5 h-3.5 text-[#059669]" />}
              status={runDone ? "success" : "running"}
              duration={148}
              args={{
                exporter: "google-cloud-trace",
                trace_id: "9f2c8b14e0a7",
                eval_metrics: ["faithfulness", "tool_precision"],
              }}
              result={{
                spans_flushed: 9,
                faithfulness: 0.98,
                policy_violations: 0,
              }}
            />
          </ToolCallGroup>
          <p className="text-[11px] text-gray-400 font-mono">
            Tip: Click any tool row above to inspect its JSON arguments &amp; response payload.
          </p>
        </div>
      )}

      {/* Tab 2: Interactive Human-in-the-Loop DecisionInbox */}
      {tab === "approvals" && (
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <DecisionInbox
              key={inboxKey}
              decisions={INITIAL_DECISIONS}
              onDecide={() => setDecidedCount((c) => Math.min(INITIAL_DECISIONS.length, c + 1))}
            />
          </div>

          <div className="lg:col-span-6 bg-white rounded-xl border border-gray-200/80 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#007a7a] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Policy-Gated Autonomy</span>
              </div>
              {decidedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setInboxKey((k) => k + 1);
                    setDecidedCount(0);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-gray-600 hover:text-[#007a7a] bg-gray-50 border border-gray-200 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              AgentShubham runs autonomously on read-only research and memory recall, but automatically
              pauses before mutating external systems—requiring explicit sign-off on every write action.
            </p>

            <ul className="space-y-2 pt-2 border-t border-gray-100 text-xs text-gray-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#007a7a] mt-1.5 shrink-0" />
                <span>AST-level SQL &amp; payload validation before any database or API write.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#007a7a] mt-1.5 shrink-0" />
                <span>Every approval or rejection is persisted into episodic memory &amp; OpenTelemetry spans.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 3: Animated affectUI IntegrationBeam MCP Topology */}
      {tab === "topology" && (
        <div className="pt-4">
          <div className="bg-white rounded-xl border border-gray-200/80 p-3 sm:p-5 overflow-hidden">
            <IntegrationBeam
              left={BEAM_LEFT}
              right={BEAM_RIGHT}
              center={{
                name: "AgentShubham",
                logo: <Bot className="w-7 h-7 text-[#05ce91]" />,
              }}
              label="AgentShubham receiving context from Memory Bank, Google ADK, and Calendar & Mail, and orchestrating GitHub MCP, BigQuery & Finance, and OpenTelemetry"
            />
          </div>
          <p className="text-[11px] text-gray-400 font-mono mt-2.5 text-center">
            Hover any connected node to isolate its beam, or click to pause synchronization.
          </p>
        </div>
      )}
    </div>
  );
}
