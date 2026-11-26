"use client";

import { useState } from "react";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Audience", href: "#audience" },
  { label: "Packages", href: "#packages" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 w-full">
      {/* Main Navbar Row */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2.5 sm:px-8">
        {/* Left: Brand Logo + Program Pill */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center group">
            <img
              src="/gfdsa-1.png"
              alt="Alister Greene Limited"
              className="h-20 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02] sm:h-24"
            />
          </a>

          <span className="hidden h-6 w-px bg-[#051408]/12 md:block" />

          <span className="hidden items-center gap-1.5 rounded-md border border-[#051408]/10 bg-white/70 px-2.5 py-1 text-xs font-semibold text-[#051408] backdrop-blur-sm md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            TMM Series
          </span>
        </div>

        {/* Center: Clean Horizontal Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium tracking-[-0.01em] text-[#051408]/85 transition-colors duration-300 hover:text-[#142D25]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Electric Lime CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#enroll"
            className="hidden items-center gap-2 rounded-[9px] bg-[#70E000] px-5 py-3 text-[14px] font-bold tracking-[-0.01em] text-[#030E14] transition-all duration-300 hover:bg-[#82EB1A] hover:shadow-md sm:inline-flex"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Enroll Your Team
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#051408]/12 bg-white/80 text-[#051408] transition-colors hover:bg-white lg:hidden"
          >
            {mobileOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Utility Info Strip (directly below navbar, Consulix Prime signature) */}
      <div className="border-y border-[#051408]/8 bg-white/35 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-2.5 text-[13px] font-medium text-[#525B54] sm:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-[#142D25]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Ikeja, Lagos, Nigeria
            </span>
            <a
              href="tel:+2347080120979"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#051408]"
            >
              <svg
                className="h-3.5 w-3.5 text-[#142D25]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +234 708 012 0979
            </a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href="mailto:info@alistergreene.com"
              className="text-[#051408]/80 transition-colors hover:text-[#051408]"
            >
              info@alistergreene.com
            </a>
            <span className="h-3.5 w-px bg-[#051408]/12" />
            <span className="text-[#525B54]">
              In-Person &amp; On-Premise Corporate
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#051408]/10 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-[15px] font-semibold text-[#051408] transition-colors hover:bg-[#F2FAF3]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enroll"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-[9px] bg-[#70E000] px-5 py-3 text-[14px] font-bold text-[#030E14]"
            >
              Nominate / Enroll Your Team
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
