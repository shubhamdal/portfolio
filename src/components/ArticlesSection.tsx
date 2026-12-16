"use client";

import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { MediumIcon, StravaIcon, CricketIcon, ChessComIcon } from "@/components/Icons";
import { ArrowUpRight, Globe } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ArticlesSection() {
  const articles = portfolioData.articles || [];
  const leadArticle = articles[0];
  const companionArticles = articles.slice(1);

  return (
    <section id="writing" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Part 1: Broadsheet Writing Layout (Lead Feature + Reading List) */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#0D0D0F]/12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium">
                Field Notes &amp; Writing
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#0D0D0F] leading-[0.98] mt-2">
                Published on Medium.
              </h2>
            </div>

            <a
              href={portfolioData.personal.medium || "https://medium.com/@shubu_google"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0D0D0F] hover:text-[#E8491D] transition-colors"
            >
              <MediumIcon className="w-4 h-4" />
              <span>All posts on @shubu_google</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-stretch">
            {/* Lead Story (7 cols) */}
            {leadArticle && (
              <a
                href={leadArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lg:col-span-7 studio-surface rounded-2xl p-7 sm:p-10 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#0D0D0F]/10 font-mono text-xs">
                    <span className="inline-flex items-center gap-2 text-[#E8491D] font-semibold uppercase tracking-wider">
                      <span>Latest · {leadArticle.date}</span>
                    </span>
                    <span className="text-[#71717A]">{leadArticle.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors leading-[1.08] mt-6">
                    {leadArticle.title}
                  </h3>

                  <p className="text-base text-[#52525B] leading-relaxed mt-4 max-w-xl">
                    {leadArticle.description}
                  </p>
                </div>

                <div className="pt-8 mt-8 border-t border-[#0D0D0F]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {leadArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#F8F7F4] border border-[#0D0D0F]/10 text-[11px] font-mono text-[#3F3F46]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors">
                    <span>Read story</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            )}

            {/* Companion Articles Stack (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {companionArticles.map((article) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 studio-surface rounded-2xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#71717A] mb-3">
                      <span className="text-[#00A86B] font-semibold uppercase tracking-wider">
                        {article.publication || "Medium"}
                      </span>
                      <span>
                        {article.date} · {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mt-2.5">
                      {article.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#0D0D0F]/8 flex items-center justify-between text-xs font-mono font-semibold text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors">
                    <span>Read on Medium</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Part 2: Playful "Offline Mode" Human Teaser Strip */}
        <Reveal delayMs={80}>
          <div className="rounded-2xl bg-[#EFEDE8] border border-[#0D0D0F]/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-semibold">
                Offline Mode
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0D0D0F]">
                When the laptop lid closes.
              </h3>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-[#3F3F46] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <StravaIcon className="w-4 h-4 text-[#E8491D]" />
                  <span>Triathlon</span>
                </span>
                <span className="text-[#0D0D0F]/20">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <CricketIcon className="w-4 h-4 text-[#B83A2E]" />
                  <span>League Cricket</span>
                </span>
                <span className="text-[#0D0D0F]/20">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <ChessComIcon className="w-4 h-4 text-[#4E7A26]" />
                  <span>Blitz Chess</span>
                </span>
                <span className="text-[#0D0D0F]/20">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#00A86B]" />
                  <span>11 Countries</span>
                </span>
              </div>
            </div>

            <Link
              href="/beyond-code"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Enter Beyond Code</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
