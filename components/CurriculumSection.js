"use client";

import { useState } from "react";

const modules = [
  {
    number: "01",
    title: "Leadership And Self: Personal Effectiveness",
    focus:
      "Building internal capabilities for personal excellence and organizational performance.",
    takeaways: [
      "Personal Leadership Standards",
      "Personal Leadership Development Plan",
      "Leadership Behavior Reflection Tools",
      "Ethical Decision-Making Tool",
    ],
  },
  {
    number: "02",
    title: "Leading Through Teams",
    focus:
      "Leading teams through effective leadership, accountability, and feedback.",
    takeaways: [
      "Prioritising high-impact leadership responsibilities",
      "Identifying & leveraging individual team strengths",
      "Creating a shared vision that motivates performance",
    ],
  },
  {
    number: "03",
    title: "Performance Management",
    focus:
      "Driving performance through coaching, accountability, and continuous improvement.",
    takeaways: [
      "Setting high-performance goals & measurable objectives",
      "Linking goals to effective performance measurement",
      "Goal-setting frameworks & KPI templates",
      "Success-factor assessment tools",
    ],
  },
  {
    number: "04",
    title: "Finance For Non-Finance Managers",
    focus: "Financial acumen for better business decisions.",
    takeaways: [
      "Interpreting core financial statements with confidence",
      "Understanding key financial drivers across departments",
      "Assessing financial implications of operational & strategic decisions",
    ],
  },
];

const timelineStages = [
  { label: "Pre-Program TNA (Corporate)", duration: "Pre-Start", width: "35%" },
  { label: "Intensive Masterclass", duration: "2 Days", width: "65%" },
  { label: "Post-Training Engagement", duration: "1 Week", width: "80%" },
  { label: "Optional Impact Evaluation", duration: "30/60/90d", width: "100%" },
];

export default function CurriculumSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="curriculum" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column (~42%): Two Stacked Accent Cards (Consulix Process Split Signature) */}
        <div className="space-y-6 lg:sticky lg:top-8 lg:col-span-5">
          {/* Card 1: Soft Mint Client Outcome Card */}
          <div className="rounded-2xl bg-[#EDF7EE] p-7 sm:p-8">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#142D25]">
              Executive Sponsor Outcome
            </span>
            <blockquote className="mt-4 font-heading text-[21px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#051408]">
              &ldquo;Within weeks of completing TMM, our unit heads stopped
              escalating operational fires and began owning departmental KPIs
              with commercial clarity.&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center gap-3.5 border-t border-[#051408]/10 pt-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#142D25] font-display text-sm font-bold text-[#93E360]">
                AO
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#051408]">
                  Adebayo Ogunlesi-Cole
                </p>
                <p className="text-[13px] text-[#525B54]">
                  Group Head of People &amp; Culture, Financial Services
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Vibrant Fresh Lime Program Journey Timeline Card */}
          <div className="rounded-2xl bg-[#93E360] p-7 text-[#051408] sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#051408]">
                Typical Program Journey
              </h3>
              <span className="rounded-full bg-[#051408] px-3 py-1 text-[11px] font-bold text-[#93E360]">
                TMM Format
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {timelineStages.map((stage) => (
                <div key={stage.label}>
                  <div className="flex items-center justify-between text-[13px] font-semibold text-[#051408]">
                    <span>{stage.label}</span>
                    <span className="font-bold">{stage.duration}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#051408]/15">
                    <div
                      style={{ width: stage.width }}
                      className="h-full rounded-full bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (~58%): Pill Badge, Heading, and 4 Numbered Modules */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            Comprehensive Curriculum Outline
          </span>

          <h2 className="mt-5 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[46px]">
            4 Modular Pillars. Built for Workplace Execution.
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#525B54]">
            Every module pairs core management theory with hands-on tools,
            decision templates, and real business scenarios participants apply
            immediately.
          </p>

          {/* 4-Step Numbered Vertical List with Hairline Dividers */}
          <div className="mt-10 divide-y divide-[#051408]/10 border-y border-[#051408]/10">
            {modules.map((mod, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={mod.number} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-4 text-left sm:gap-5"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[14px] font-bold transition-colors duration-300 ${
                        isOpen
                          ? "border-[#051408] bg-[#051408] text-[#93E360]"
                          : "border-[#051408]/15 bg-[#F2FAF3] text-[#051408]"
                      }`}
                    >
                      {mod.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#142D25]">
                            Module {mod.number}
                          </span>
                          <h3 className="mt-0.5 font-heading text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#051408] sm:text-[23px]">
                            {mod.title}
                          </h3>
                        </div>
                        <span
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#051408]/12 text-[#051408] transition-transform duration-300 ${
                            isOpen ? "rotate-180 bg-[#F2FCE9]" : "bg-white"
                          }`}
                        >
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </div>

                      <p className="mt-2 text-[15px] leading-[1.6] text-[#525B54]">
                        {mod.focus}
                      </p>

                      {isOpen && (
                        <div className="mt-4 rounded-xl bg-[#F2FAF3] p-4 sm:p-5">
                          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#142D25]">
                            Practical Takeaways &amp; Tools
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {mod.takeaways.map((tool) => (
                              <li
                                key={tool}
                                className="flex items-start gap-2 text-[14px] leading-snug text-[#051408]"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#70E000]" />
                                <span>{tool}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
