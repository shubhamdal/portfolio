"use client";

import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, MediumIcon } from "@/components/Icons";
import { Mail } from "lucide-react";

export default function SocialSidebars() {
  return (
    <>
      {/* Left Margin Rail (wide screens only so standard laptops keep clean editorial margins) */}
      <div className="hidden 2xl:flex fixed left-7 bottom-0 z-40 flex-col items-center gap-5">
        <div className="flex flex-col items-center gap-4">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-[#78736A] hover:text-[#0F5C52] hover:-translate-y-0.5 transition-all duration-200"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-[#78736A] hover:text-[#0F5C52] hover:-translate-y-0.5 transition-all duration-200"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          {portfolioData.personal.medium && (
            <a
              href={portfolioData.personal.medium}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium Articles"
              className="text-[#78736A] hover:text-[#0F5C52] hover:-translate-y-0.5 transition-all duration-200"
            >
              <MediumIcon className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${portfolioData.personal.email}`}
            aria-label="Direct Email"
            className="text-[#78736A] hover:text-[#0F5C52] hover:-translate-y-0.5 transition-all duration-200"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
        <div className="w-px h-24 bg-[#121314]/18" />
      </div>

      {/* Right Margin Rail */}
      <div className="hidden 2xl:flex fixed right-7 bottom-0 z-40 flex-col items-center gap-5">
        <a
          href={`mailto:${portfolioData.personal.email}`}
          className="text-[11px] font-mono text-[#78736A] hover:text-[#0F5C52] hover:-translate-y-0.5 transition-all duration-200 tracking-wider [writing-mode:vertical-rl]"
        >
          {portfolioData.personal.email}
        </a>
        <div className="w-px h-24 bg-[#121314]/18" />
      </div>
    </>
  );
}
