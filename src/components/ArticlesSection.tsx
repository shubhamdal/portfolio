"use client";

import { portfolioData } from "@/data/portfolio";
import { MediumIcon } from "@/components/Icons";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ArticlesSection() {
  const articles = portfolioData.articles || [];

  return (
    <section id="articles" className="py-24 border-t border-[#121314]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Chapter Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-6">
              <p className="editorial-kicker">04 / Writing</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#121314] leading-[1.02] mt-2">
                Notes from the{" "}
                <span className="italic text-[#0F5C52]">engineering field.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="text-sm sm:text-base text-[#57534E] max-w-md lg:ml-auto leading-relaxed">
                Technical deep dives on Medium covering Agentic AI, OpenTelemetry observability,
                serverless BigQuery migrations, and personal Google Cloud builds.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Magazine Spread */}
        <Reveal delayMs={70}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {articles.map((article, idx) => (
              <article
                key={article.id}
                className="atelier-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  {/* Meta Header */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#121314]/8 font-mono text-[11px]">
                    <span className="text-[#0F5C52] uppercase tracking-wider font-medium">
                      0{idx + 1} · {article.publication || "Medium"}
                    </span>
                    <span className="text-[#78736A]">
                      {article.date} · {article.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-[1.65rem] text-[#121314] group-hover:text-[#0F5C52] transition-colors leading-[1.15] mb-3.5">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5"
                    >
                      <span>{article.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[#78736A] group-hover:text-[#0F5C52] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-1.5" />
                    </a>
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#57534E] leading-[1.7] mb-6">
                    {article.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#121314]/8 mb-5">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#F5F2EB] text-[#57534E] border border-[#121314]/8"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read Action */}
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs font-semibold text-[#0F5C52] gap-1.5"
                  >
                    <MediumIcon className="w-3.5 h-3.5" />
                    <span>Read on Medium</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Medium Profile Editorial Banner */}
          <div className="rounded-2xl bg-[#ECE7DC]/75 border border-[#121314]/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B85D3B]">
                Published on Medium · @shubu_google
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#121314] mt-1">
                Explore more engineering articles &amp; tutorials
              </h3>
            </div>

            <a
              href={portfolioData.personal.medium || "https://medium.com/@shubu_google"}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#121314] hover:bg-[#0F5C52] text-[#F5F2EB] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors"
            >
              <MediumIcon className="w-4 h-4" />
              <span>Visit Medium Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
