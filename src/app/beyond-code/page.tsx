"use client";

import Link from "next/link";
import { ArrowLeft, Crown, Camera, ArrowUpRight, Globe, Search } from "lucide-react";
import { StravaIcon, CricketIcon, ChessComIcon, GooglePhotosIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import { openCommandPalette } from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function BeyondCodePage() {
  const pursuits = [
    {
      index: "01",
      tag: "Endurance",
      title: "Triathlon Enthusiast",
      subtitle: "Swim · Bike · Run",
      description:
        "Endurance sports teach the ultimate lessons in pacing, consistency, and discipline. Whether pushing through long-distance cycling routes, pool swim sessions, or early morning tempo runs, endurance training is my daily mental reset.",
      points: [
        "Weekly swim, cycle & run regime",
        "Pacing & mental resilience",
        "GPS-tracked workouts on Strava",
      ],
      href: portfolioData.personal.hobbies.strava,
      cta: "View Strava Profile",
      accent: "#C8501A",
      icon: <StravaIcon className="w-5 h-5" />,
    },
    {
      index: "02",
      tag: "Team Sport",
      title: "Competitive Cricket",
      subtitle: "League Matches & Tournaments",
      description:
        "Cricket is a lifelong passion. Playing competitive league matches sharpens high-pressure tactical decisions, team camaraderie, and the ability to execute calmly when the game is on the line.",
      points: [
        "All-round competitive player",
        "Weekend club & corporate leagues",
        "Ball-by-ball match analytics on CricHeroes",
      ],
      href: portfolioData.personal.hobbies.cricheroes,
      cta: "View CricHeroes Profile",
      accent: "#B83A2E",
      icon: <CricketIcon className="w-5 h-5" />,
    },
    {
      index: "03",
      tag: "Tactics & Blitz",
      title: "Chess & Game Theory",
      subtitle: "Calculation · Patience · Strategy",
      description:
        "Chess is pure calculation and anticipation. Calculating variations and planning long-term positional structures closely mirrors architecting distributed, fault-tolerant software systems.",
      points: [
        "Positional strategy & endgame calculation",
        "Rapid pattern recognition under time pressure",
        "Active games on Chess.com (@shubhamdal)",
      ],
      href: portfolioData.personal.hobbies.chess,
      cta: "View Chess.com Profile",
      accent: "#4E7A26",
      icon: <ChessComIcon className="w-5 h-5" />,
    },
  ];

  const albums = [
    {
      title: "Triathlon Photos",
      label: "Triathlon & Races",
      sub: "Endurance & Training",
      desc: "Cycling routes, swim sessions, and race day moments.",
      href: portfolioData.personal.hobbies.photos.triathlon,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <StravaIcon className="w-5 h-5 text-[#C8501A]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
    {
      title: "Cricket Photos",
      label: "Match Day & Leagues",
      sub: "Competitive Cricket",
      desc: "Tournament matches, celebrations, and on-field action.",
      href: portfolioData.personal.hobbies.photos.cricket,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <CricketIcon className="w-5 h-5 text-[#B83A2E]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
    {
      title: "Chess Activity",
      label: "Game Theory & Tactics",
      sub: "Blitz & Puzzles",
      desc: "Games, tactical puzzles, and match records on Chess.com.",
      href: portfolioData.personal.hobbies.chess,
      cta: "View Profile (@shubhamdal)",
      badge: "Chess.com",
      icon: <ChessComIcon className="w-5 h-5 text-[#4E7A26]" />,
      badgeIcon: <Crown className="w-3 h-3" />,
    },
    {
      title: "Travel Photos",
      label: "Around the World",
      sub: "11 Countries Explored",
      desc: "Captures from 11 countries across 4 continents and memorable global journeys.",
      href: portfolioData.personal.hobbies.photos.travel,
      cta: "Open Google Photos",
      badge: "Album",
      icon: <Globe className="w-5 h-5 text-[#0F5C52]" />,
      badgeIcon: <GooglePhotosIcon className="w-3 h-3" />,
    },
  ];

  return (
    <div className="paper-grain min-h-screen flex flex-col bg-[#F5F2EB] text-[#121314]">
      {/* Editorial Sticky Header */}
      <header className="sticky top-0 z-50 atelier-nav border-b border-[#121314]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4A4742] hover:text-[#0F5C52] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick-ask palette"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FCFBF8] border border-[#121314]/12 hover:border-[#0F5C52]/50 text-xs text-[#4A4742] cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#0F5C52]" />
              <kbd className="font-mono text-[10px] px-1 rounded bg-[#ECE7DC]">⌘K</kbd>
            </button>

            <Link
              href="/"
              className="flex items-baseline gap-0.5 text-lg sm:text-xl text-[#121314] hover:opacity-80 transition-opacity"
            >
              <span className="font-display">Shubham Chawla</span>
              <span className="font-mono text-[11px] text-[#0F5C52] font-medium">.dev</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Editorial Header */}
          <Reveal>
            <div className="max-w-3xl mb-16">
              <p className="editorial-kicker">Life Outside the Terminal</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#121314] leading-[0.96] mt-2">
                Beyond <span className="italic text-[#0F5C52]">Code</span>
              </h1>
              <p className="text-base sm:text-lg text-[#57534E] mt-5 leading-[1.75]">
                When I&apos;m not architecting enterprise Big Data lakehouses or building AgentShubham,
                I channel my energy into endurance athletics, competitive cricket, chess, and exploring
                the world.
              </p>
            </div>
          </Reveal>

          {/* 3 Pursuits Grid */}
          <Reveal delayMs={60}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
              {pursuits.map((item) => (
                <article
                  key={item.title}
                  className="atelier-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#121314]/8">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#78736A]">
                        {item.index} · {item.tag}
                      </span>
                      <span style={{ color: item.accent }}>{item.icon}</span>
                    </div>

                    <h2 className="font-display text-3xl text-[#121314] leading-tight">
                      {item.title}
                    </h2>
                    <p
                      className="font-mono text-[11px] uppercase tracking-wider mt-1.5 mb-4"
                      style={{ color: item.accent }}
                    >
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-[#57534E] leading-[1.7] mb-5">{item.description}</p>

                    <ul className="space-y-2 pt-4 border-t border-[#121314]/8 text-xs text-[#4A4742] mb-6">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                            style={{ backgroundColor: item.accent }}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#121314] hover:bg-[#0F5C52] text-[#F5F2EB] px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Moments & Photo Albums */}
          <Reveal delayMs={90}>
            <div className="border-t border-[#121314]/10 pt-16 mb-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="editorial-kicker">Albums &amp; Captures</p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#121314] mt-1.5">
                    Moments &amp; Field Captures
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#78736A]">
                  <Camera className="w-3.5 h-3.5 text-[#0F5C52]" />
                  <span>Live Google Photos &amp; Profiles</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {albums.map((album) => (
                  <a
                    key={album.title}
                    href={album.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="atelier-card rounded-2xl overflow-hidden flex flex-col group"
                  >
                    <div className="aspect-[4/3] bg-[#ECE7DC]/70 flex flex-col items-center justify-center p-5 relative border-b border-[#121314]/8">
                      <div className="w-12 h-12 rounded-full bg-[#FCFBF8] border border-[#121314]/10 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                        {album.icon}
                      </div>
                      <span className="font-display text-xl text-[#121314]">{album.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#78736A] mt-1">
                        {album.sub}
                      </span>

                      <div className="absolute top-3 right-3 bg-[#FCFBF8] border border-[#121314]/10 text-[#4A4742] font-mono text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                        {album.badgeIcon}
                        <span>{album.badge}</span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-[#121314] group-hover:text-[#0F5C52] transition-colors">
                          {album.title}
                        </h3>
                        <p className="text-xs text-[#57534E] mt-1 leading-relaxed">{album.desc}</p>
                      </div>
                      <div className="pt-3 mt-4 border-t border-[#121314]/8 flex items-center justify-between font-mono text-[11px] font-medium text-[#0F5C52]">
                        <span>{album.cta}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Global Footprint */}
          <Reveal delayMs={120}>
            <div className="border-t border-[#121314]/10 pt-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="editorial-kicker">Global Footprint</p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#121314] mt-1.5">
                    Visited Countries
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#57534E]">
                  11 Countries · 4 Continents
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {portfolioData.personal.hobbies.visitedCountries.map((country) => (
                  <div
                    key={country.name}
                    className="atelier-card rounded-xl p-3.5 flex items-center gap-3 group"
                  >
                    <span className="text-2xl select-none" role="img" aria-label={country.name}>
                      {country.flag}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#121314] group-hover:text-[#0F5C52] transition-colors truncate">
                        {country.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#78736A] uppercase truncate">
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
    </div>
  );
}
