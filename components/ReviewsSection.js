"use client";

import { useState } from "react";

const reviews = [
  {
    quote:
      "The Middle Manager program completely reshaped how our department heads run performance reviews and translate executive priorities into weekly team execution. The finance module alone paid for the entire cohort.",
    author: "Folake Adeyemi",
    role: "HR & Learning Director, Commercial Banking Group",
    initials: "FA",
    cohort: "In-House Corporate Cohort (22 Managers)",
  },
  {
    quote:
      "Moving from a technical lead role into managing 14 people felt overwhelming. TMM gave me a Personal Leadership Development Plan and practical coaching frameworks I started using the very next Monday.",
    author: "Chukwudi Nnamdi",
    role: "Operations Manager, FMCG & Logistics",
    initials: "CN",
    cohort: "Public Cohort — Lagos",
  },
  {
    quote:
      "What sets Alister Greene apart is how contextualized the case studies are. Our unit supervisors didn't just sit through slides—they worked through real cross-functional bottlenecks and left with KPI templates.",
    author: "Zainab Abdullahi",
    role: "Head of Talent Development, Energy & Infrastructure",
    initials: "ZA",
    cohort: "In-House Corporate Cohort (15+ Delegates)",
  },
];

const proofMetrics = [
  { value: "4 Pillars", label: "Core leadership & finance modules" },
  { value: "2 + 1", label: "Days intensive + 1-wk follow-through" },
  { value: "30/60/90", label: "Optional post-training ROI tracking" },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((idx) => (idx === 0 ? reviews.length - 1 : idx - 1));
  const next = () =>
    setCurrent((idx) => (idx === reviews.length - 1 ? 0 : idx + 1));

  const active = reviews[current];

  return (
    <section id="reviews" className="bg-white pb-36 pt-6 sm:pb-44 sm:pt-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            Participant &amp; Sponsor Reviews
          </span>

          <h2 className="mx-auto mt-5 max-w-[700px] font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[48px]">
            Leaders choose TMM—and the results show.
          </h2>
        </div>

        {/* Bento Testimonial Container (Consulix Signature: Soft Mint Outer Frame + 2 White Inner Cards) */}
        <div className="mt-12 rounded-3xl bg-[#F2FCE9] p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            {/* Left White Card (~32%): 3 Bold Proof Metrics */}
            <div className="flex flex-col justify-between divide-y divide-[#051408]/8 rounded-2xl bg-white p-7 shadow-xs lg:col-span-4">
              {proofMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-5 first:pt-1 last:pb-1"
                >
                  <p className="font-display text-[36px] font-extrabold leading-none tracking-[-0.03em] text-[#051408]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[14px] font-medium text-[#525B54]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Right White Card (~68%): Interactive 5-Star Testimonial Carousel */}
            <div
              aria-live="polite"
              className="flex flex-col justify-between rounded-2xl bg-white p-7 shadow-xs sm:p-10 lg:col-span-8"
            >
              <div>
                {/* 5 Gold Stars + Cohort Tag */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="h-5 w-5 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="rounded-full bg-[#F2FAF3] px-3 py-1 text-[12px] font-semibold text-[#142D25]">
                    {active.cohort}
                  </span>
                </div>

                {/* Quote Text */}
                <blockquote className="mt-6 font-heading text-[21px] font-medium leading-[1.45] tracking-[-0.02em] text-[#051408] sm:text-[25px]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              {/* Bottom Bar: Author Info + Circular Outlined Prev/Next Arrows */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#051408]/8 pt-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#051408] font-display text-sm font-bold text-[#93E360]">
                    {active.initials}
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-[#051408]">
                      {active.author}
                    </p>
                    <p className="text-[13.5px] text-[#525B54]">{active.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="mr-1 text-xs font-semibold text-[#525B54]">
                    0{current + 1} / 0{reviews.length}
                  </span>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#051408]/15 bg-white text-[#051408] transition-all duration-300 hover:border-[#051408] hover:bg-[#051408] hover:text-white"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#051408]/15 bg-white text-[#051408] transition-all duration-300 hover:border-[#051408] hover:bg-[#051408] hover:text-white"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
