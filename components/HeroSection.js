"use client";

import { useState } from "react";

const heroPanels = [
  {
    id: 0,
    image: "/images/hero-panel-1.jpg",
    alt: "Senior executives and mid-level managers collaborating in a strategic leadership workshop",
    eyebrow: "THE MIDDLE MANAGER REALITY",
    metric: "70%",
    caption:
      "Feel caught between executive expectations and frontline resistance without structured development.",
  },
  {
    id: 1,
    image: "/images/hero-panel-2.jpg",
    alt: "Mid-level corporate manager leading a cross-functional team huddle",
    eyebrow: "PROGRAM INTENSITY",
    metric: "2 Days",
    caption:
      "Intensive executive masterclass backed by 1 week of guided post-training workplace engagement.",
  },
  {
    id: 2,
    image: "/images/hero-panel-3.jpg",
    alt: "Alister Greene management consultant facilitating an interactive corporate masterclass",
    eyebrow: "CREDENTIAL AWARDED",
    metric: "Certified",
    caption:
      "Certificate of Completion in Managerial Excellence for every graduating cohort member.",
  },
];

export default function HeroSection() {
  const [activePanel, setActivePanel] = useState(0);

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Copy, CTAs & Program Highlights */}
        <div className="lg:col-span-6">
          {/* Soft Mint Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#D8F7C6] px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-2 w-2 rounded-full bg-[#142D25]" />
            Alister Greene Executive TMM Series
          </div>

          {/* Tight Display Headline */}
          <h1 className="mt-6 font-display text-[42px] font-extrabold leading-[1.03] tracking-[-0.025em] text-[#051408] sm:text-[56px] xl:text-[64px]">
            Bridge the Gap Between Strategic Vision and Operational Reality.
          </h1>

          {/* Supporting Subtext */}
          <p className="mt-6 max-w-[540px] text-[16px] leading-[1.65] text-[#525B54] sm:text-[17px]">
            Equip your mid-level leaders with the strategic mindset,
            cross-functional agility, and team execution power required to turn
            high-level corporate strategies into measurable performance.
          </p>

          {/* Dual CTA Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#enroll"
              className="inline-flex items-center gap-2.5 rounded-[8px] bg-[#051408] px-6 py-4 font-heading text-[16px] font-bold tracking-[-0.02em] text-white transition-all duration-300 hover:bg-[#142D25] hover:shadow-lg"
            >
              <svg
                className="h-4 w-4 text-[#93E360]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              Nominate / Enroll Your Team
            </a>

            <a
              href="#enroll"
              className="inline-flex items-center gap-2.5 rounded-[8px] border border-[#051408]/12 bg-white/80 px-5 py-4 font-heading text-[15px] font-bold tracking-[-0.02em] text-[#051408] backdrop-blur-sm transition-all duration-300 hover:border-[#051408]/30 hover:bg-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2FCE9] text-[#051408]">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </span>
              Download Full Course Brochure
            </a>
          </div>

          {/* 3-Column Program Highlights (Key Highlights Badges mapped to Consulix KPI Row) */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#051408]/10 pt-7 sm:grid-cols-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#142D25]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
                Duration
              </span>
              <p className="mt-1 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-[#051408]">
                2-Day Intensive
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-[#525B54]">
                + 1-week post-training engagement
              </p>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#142D25]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
                Format
              </span>
              <p className="mt-1 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-[#051408]">
                In-Person
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-[#525B54]">
                Public cohort or On-Premise Corporate
              </p>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#142D25]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
                Certification
              </span>
              <p className="mt-1 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-[#051408]">
                Certified
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-[#525B54]">
                Completion in Managerial Excellence
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Signature 3-Panel Interactive Accordion Gallery */}
        <div className="lg:col-span-6">
          <div className="flex h-[460px] gap-3 sm:h-[540px] sm:gap-4">
            {heroPanels.map((panel) => {
              const isActive = activePanel === panel.id;
              return (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => setActivePanel(panel.id)}
                  onMouseEnter={() => setActivePanel(panel.id)}
                  aria-label={`View highlight: ${panel.eyebrow}`}
                  className={`group relative h-full overflow-hidden rounded-2xl bg-[#142D25] text-left transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70E000] ${
                    isActive ? "flex-[4]" : "flex-[1] cursor-pointer"
                  }`}
                >
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle dark-green gradient scrim */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-[#051408]/80 via-[#051408]/20 to-transparent"
                        : "bg-[#051408]/45 hover:bg-[#051408]/30"
                    }`}
                  />

                  {/* Frosted Glassmorphic Stat Card inside Expanded Panel */}
                  <div
                    className={`absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-[#051408]/55 p-5 text-white backdrop-blur-md transition-all duration-500 sm:inset-x-5 sm:bottom-5 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-4 opacity-0"
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#93E360]">
                      {panel.eyebrow}
                    </p>
                    <p className="mt-1.5 font-display text-[40px] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[48px]">
                      {panel.metric}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/85">
                      {panel.caption}
                    </p>
                  </div>

                  {/* Collapsed vertical pill indicator */}
                  {!isActive && (
                    <div className="absolute inset-x-0 bottom-5 flex justify-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-xs font-bold text-white backdrop-blur-sm">
                        0{panel.id + 1}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
