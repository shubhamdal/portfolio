"use client";

import Link from "next/link";
import { ArrowLeft, Crown, ArrowUpRight, Globe } from "lucide-react";
import { StravaIcon, CricketIcon, ChessComIcon, GooglePhotosIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import Reveal from "@/components/Reveal";

export default function BeyondCodePage() {
  const pursuits = [
    {
      index: "01",
      tag: "Endurance",
      title: "Triathlon",
      subtitle: "Swim · Bike · Run",
      description:
        "Endurance sports teach pacing, consistency, and calm under fatigue. Long cycling routes, pool sessions, and early morning tempo runs are my daily mental reset.",
      href: portfolioData.personal.hobbies.strava,
      cta: "Strava Profile",
      accent: "#E8491D",
      icon: <StravaIcon className="w-5 h-5" />,
    },
    {
      index: "02",
      tag: "Team Sport",
      title: "League Cricket",
      subtitle: "Weekend Matches & Tournaments",
      description:
        "A lifelong obsession. Competitive club and corporate leagues sharpen high-pressure tactical decisions, camaraderie, and executing calmly when the game is on the line.",
      href: portfolioData.personal.hobbies.cricheroes,
      cta: "CricHeroes Stats",
      accent: "#B83A2E",
      icon: <CricketIcon className="w-5 h-5" />,
    },
    {
      index: "03",
      tag: "Tactics & Blitz",
      title: "Chess",
      subtitle: "Calculation · Endgames",
      description:
        "Pure calculation and anticipation. Evaluating lines and building long-term positional structure feels a lot like designing resilient distributed systems.",
      href: portfolioData.personal.hobbies.chess,
      cta: "Chess.com (@shubhamdal)",
      accent: "#00A86B",
      icon: <ChessComIcon className="w-5 h-5" />,
    },
  ];

  const albums = [
    {
      title: "Triathlon & Races",
      desc: "Cycling routes, swim sessions, and race day moments.",
      href: portfolioData.personal.hobbies.photos.triathlon,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <StravaIcon className="w-5 h-5 text-[#E8491D]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
    {
      title: "Match Day Cricket",
      desc: "Tournament matches, celebrations, and on-field action.",
      href: portfolioData.personal.hobbies.photos.cricket,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <CricketIcon className="w-5 h-5 text-[#B83A2E]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
    {
      title: "Chess Activity",
      desc: "Blitz games, tactical puzzles, and match records.",
      href: portfolioData.personal.hobbies.chess,
      cta: "View Chess.com",
      badge: "Live",
      icon: <ChessComIcon className="w-5 h-5 text-[#00A86B]" />,
      badgeIcon: <Crown className="w-3 h-3" />,
    },
    {
      title: "Around the World",
      desc: "Captures from 11 countries across 4 continents.",
      href: portfolioData.personal.hobbies.photos.travel,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <Globe className="w-5 h-5 text-[#0D0D0F]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
  ];

  return (
    <div className="studio-canvas min-h-screen flex flex-col bg-[#F8F7F4] text-[#0D0D0F]">
      <Navbar />

      <main id="hero" className="flex-1 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {/* Header */}
          <Reveal>
            <div className="space-y-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#52525B] hover:text-[#E8491D] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Studio</span>
              </Link>

              <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-[5.75rem] text-[#0D0D0F] leading-[0.94]">
                Beyond <span className="text-[#E8491D]">Code.</span>
              </h1>

              <p className="text-base sm:text-xl text-[#52525B] max-w-2xl leading-relaxed">
                Triathlons, competitive cricket leagues, blitz chess, and passport stamps across 11
                countries.
              </p>
            </div>
          </Reveal>

          {/* 3 Pursuits */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pursuits.map((item) => (
                <article
                  key={item.title}
                  className="studio-surface rounded-2xl p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#0D0D0F]/10">
                      <span className="font-mono text-xs text-[#71717A]">
                        {item.index} · {item.tag}
                      </span>
                      <span style={{ color: item.accent }}>{item.icon}</span>
                    </div>

                    <h2 className="font-display font-bold text-3xl text-[#0D0D0F]">{item.title}</h2>
                    <p
                      className="font-mono text-[11px] uppercase tracking-wider mt-1.5 mb-4"
                      style={{ color: item.accent }}
                    >
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-[#52525B] leading-relaxed mb-6">{item.description}</p>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#0D0D0F] hover:bg-[#E8491D] text-white text-xs font-semibold transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Photo Albums */}
          <Reveal delayMs={90}>
            <div className="pt-14 border-t border-[#0D0D0F]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8491D] font-medium">
                    Captures
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0D0D0F] mt-1">
                    Albums &amp; Profiles
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {albums.map((album) => (
                  <a
                    key={album.title}
                    href={album.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-surface rounded-2xl p-6 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#F8F7F4] border border-[#0D0D0F]/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                          {album.icon}
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F7F4] border border-[#0D0D0F]/10 font-mono text-[10px] text-[#52525B]">
                          {album.badgeIcon}
                          <span>{album.badge}</span>
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors">
                        {album.title}
                      </h3>
                      <p className="text-xs text-[#52525B] leading-relaxed mt-1.5">{album.desc}</p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#0D0D0F]/8 flex items-center justify-between font-mono text-[11px] font-semibold text-[#0D0D0F] group-hover:text-[#E8491D] transition-colors">
                      <span>{album.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Visited Countries */}
          <Reveal delayMs={120}>
            <div className="pt-14 border-t border-[#0D0D0F]/10 pb-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00A86B] font-medium">
                    Passport Stamps
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0D0D0F] mt-1">
                    11 Countries · 4 Continents
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {portfolioData.personal.hobbies.visitedCountries.map((country) => (
                  <div
                    key={country.name}
                    className="studio-surface rounded-xl p-3.5 flex items-center gap-3"
                  >
                    <span className="text-2xl select-none" role="img" aria-label={country.name}>
                      {country.flag}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0D0D0F] truncate">{country.name}</p>
                      <p className="font-mono text-[10px] text-[#71717A] uppercase truncate">
                        {country.region}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </main>

      <Footer />
      <FloatingDock />
    </div>
  );
}
