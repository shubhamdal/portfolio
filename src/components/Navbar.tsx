"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { CricketIcon } from "@/components/Icons";
import { openCommandPalette } from "@/components/CommandPalette";
import { portfolioData } from "@/data/portfolio";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "About", href: "/#whoami" },
    { label: "Work", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Writing", href: "/#articles" },
    { label: "Skills", href: "/#skills" },
    { label: "Beyond Code", href: "/beyond-code" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "atelier-nav border-b border-[#121314]/10 shadow-[0_4px_20px_-14px_rgba(18,19,20,0.2)]"
          : "bg-[#F5F2EB]/70 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Editorial Wordmark */}
        <Link
          href="/"
          className="flex items-baseline gap-0.5 text-xl sm:text-[22px] tracking-tight text-[#121314] hover:opacity-80 transition-opacity"
        >
          <span className="font-display">Shubham Chawla</span>
          <span className="font-mono text-xs text-[#0F5C52] font-medium">.dev</span>
        </Link>

        {/* Desktop Nav + Cmd+K Trigger + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-6 text-[13px] font-medium text-[#4A4742]">
            {navLinks.map((link) => {
              const isBeyond = link.href === "/beyond-code";
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`editorial-link py-1 gap-1.5 transition-colors ${
                    isBeyond
                      ? "text-[#0F5C52] font-semibold"
                      : "hover:text-[#121314]"
                  }`}
                >
                  {isBeyond && <CricketIcon className="w-3.5 h-3.5 text-[#0F5C52]" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <span className="h-4 w-px bg-[#121314]/12" aria-hidden="true" />

          {/* Tactile Cmd+K Quick-Ask Button */}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick-ask and command palette"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FCFBF8] border border-[#121314]/12 hover:border-[#0F5C52]/50 text-xs text-[#4A4742] hover:text-[#121314] transition-all cursor-pointer shadow-[0_1px_2px_rgba(18,19,20,0.04)]"
          >
            <Search className="w-3.5 h-3.5 text-[#0F5C52]" />
            <span>Ask</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#ECE7DC] text-[#57534E]">
              ⌘K
            </kbd>
          </button>

          {/* Primary Contact CTA */}
          <Link
            href="/#contact"
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#121314] text-[#F5F2EB] hover:bg-[#0F5C52] transition-colors"
          >
            Say Hello
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick-ask palette"
            className="p-2 rounded-lg bg-[#FCFBF8] border border-[#121314]/12 text-[#121314] cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#0F5C52]" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 text-[#121314] hover:text-[#0F5C52] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FCFBF8]/98 backdrop-blur-md border-b border-[#121314]/10 px-6 py-5 space-y-3 shadow-lg">
          {navLinks.map((link) => {
            const isBeyond = link.href === "/beyond-code";
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 text-sm font-medium py-1.5 transition-colors ${
                  isBeyond ? "text-[#0F5C52] font-semibold" : "text-[#292724] hover:text-[#0F5C52]"
                }`}
              >
                {isBeyond && <CricketIcon className="w-3.5 h-3.5 text-[#0F5C52]" />}
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#121314]/10 flex items-center justify-between gap-3">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="text-xs font-mono text-[#0F5C52] truncate"
            >
              {portfolioData.personal.email}
            </a>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#121314] text-[#F5F2EB] shrink-0"
            >
              Say Hello
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
