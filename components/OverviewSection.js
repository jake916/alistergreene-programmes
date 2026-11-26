const learningOutcomes = [
  {
    title: "Strategic Alignment",
    description:
      "Translate C-suite objectives into clear, actionable department KPIs.",
  },
  {
    title: "Performance Management",
    description:
      "Master difficult conversations, performance reviews, and feedback loops.",
  },
  {
    title: "Cross-Functional Collaboration",
    description:
      "Break down organizational silos and optimize cross-departmental workflows.",
  },
  {
    title: "Leadership Intelligence",
    description:
      "Lead diverse teams with empathy, authority, and conflict-resolution skills.",
  },
  {
    title: "Financial & Operational Literacy",
    description:
      "Understand how operational decisions directly impact the P&L statement.",
  },
];

export default function OverviewSection() {
  return (
    <section id="overview" className="mint-section-gradient py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Program Overview + 5 Learning Outcomes Checklist + Full-Width Lime CTA */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            Program Overview &amp; Objectives
          </span>

          <h2 className="mt-5 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[46px]">
            Transforming Functional Experts into Strategic Leaders.
          </h2>

          <p className="mt-5 text-[16px] leading-[1.65] text-[#525B54]">
            The Middle Manager (TMM) program by Alister Greene equips mid-tier
            leaders with actionable frameworks to drive team performance, foster
            psychological safety, and deliver bottom-line results.
          </p>

          {/* 5 Key Learning Outcomes Checklist */}
          <ul className="mt-7 space-y-4">
            {learningOutcomes.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#051408] text-[#93E360]">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <p className="text-[15px] leading-[1.55] text-[#525B54]">
                  <strong className="font-semibold text-[#051408]">
                    {item.title}:
                  </strong>{" "}
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          {/* Full-width Fresh Lime CTA Button (Consulix About Section Signature) */}
          <div className="mt-8">
            <a
              href="#enroll"
              className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#93E360] px-6 text-[15px] font-bold tracking-[-0.02em] text-[#051408] transition-all duration-300 hover:bg-[#70E000] hover:shadow-md"
            >
              Nominate / Enroll Your Team
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right Column: Editorial Photo + Two Stacked Floating White Stat Cards */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl bg-[#142D25] shadow-xl">
            <img
              src="/images/overview-leadership.jpg"
              alt="Corporate leadership cohort collaborating with strategic frameworks during a TMM session"
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#051408]/35 via-transparent to-transparent" />
          </div>

          {/* Floating Stacked White Stat Cards (Bottom-Right Overlap) */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:bottom-6 sm:right-6 sm:mt-0 sm:w-[270px] sm:grid-cols-1">
            <div className="rounded-xl border border-[#051408]/8 bg-white p-5 shadow-lg">
              <p className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#051408]">
                2 Days + 1 Wk
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-[#525B54]">
                Intensive masterclass with guided post-training follow-through
              </p>
            </div>
            <div className="rounded-xl border border-[#051408]/8 bg-white p-5 shadow-lg">
              <p className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#051408]">
                4 Pillars
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-[#525B54]">
                Action-oriented toolkit for immediate workplace application
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
