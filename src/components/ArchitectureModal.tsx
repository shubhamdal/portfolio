"use client";

import { useEffect } from "react";
import { X, Network, CheckCircle2, Activity, ArrowUpRight } from "lucide-react";
import { SystemProject } from "@/data/portfolio";
import { GithubIcon } from "@/components/Icons";

interface ArchitectureModalProps {
  project: SystemProject | null;
  onClose: () => void;
}

export default function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#111315]/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Architecture blueprint for ${project.title}`}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FCFBF8] border border-[#121314]/15 rounded-2xl shadow-2xl overflow-hidden text-[#121314] flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#F5F2EB] border-b border-[#121314]/10 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#0F5C52]/10 text-[#0F5C52] mt-0.5 shrink-0">
              <Network className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B85D3B] font-medium block">
                Architecture Blueprint · {project.status}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#121314] leading-tight mt-0.5">
                {project.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#78736A] hover:text-[#121314] hover:bg-[#121314]/5 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* System Rationale */}
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78736A] mb-2">
              System Rationale
            </h4>
            <p className="text-sm text-[#4A4742] leading-[1.75]">{project.description}</p>
          </div>

          {/* End-to-End Execution Pipeline */}
          {project.architectureFlow && project.architectureFlow.length > 0 && (
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5C52] mb-3 flex items-center gap-1.5 font-semibold">
                <Activity className="w-3.5 h-3.5" />
                Pipeline Execution Flow
              </h4>
              <div className="p-4 sm:p-5 rounded-xl bg-[#F5F2EB] border border-[#121314]/10 text-xs font-mono space-y-1.5">
                {project.architectureFlow.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#121314] text-[#F5F2EB] flex items-center justify-center text-[10px] font-semibold">
                      0{idx + 1}
                    </span>
                    <div className="pt-1 text-[#292724] font-medium leading-snug">
                      {step}
                      {idx < project.architectureFlow!.length - 1 && (
                        <div className="w-px h-3 bg-[#121314]/20 my-1.5 ml-2.5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Highlights */}
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78736A] mb-2.5">
              Technical Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight, idx) => {
                const colonIndex = highlight.indexOf(":");
                const hasLead = colonIndex > 0 && colonIndex < 45;
                const lead = hasLead ? highlight.slice(0, colonIndex) : null;
                const rest = hasLead ? highlight.slice(colonIndex + 1).trim() : highlight;

                return (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A4742] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5C52] flex-shrink-0 mt-0.5" />
                    <span>
                      {lead && <strong className="text-[#121314] font-semibold">{lead}: </strong>}
                      {rest}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 divide-x divide-[#121314]/10 py-3.5 rounded-xl bg-[#F5F2EB] border border-[#121314]/10 text-center font-mono">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="px-2">
                <div className="text-xs sm:text-sm font-bold text-[#0F5C52]">{m.value}</div>
                <div className="text-[10px] text-[#78736A] mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78736A] mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#F5F2EB] border border-[#121314]/10 text-[11px] font-mono text-[#292724]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F5F2EB] border-t border-[#121314]/10 flex items-center justify-between text-xs">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0F5C52] hover:text-[#121314] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>View Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="font-mono text-[#78736A]">Private Production System</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#121314] hover:bg-[#0F5C52] text-[#F5F2EB] transition-colors cursor-pointer font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
