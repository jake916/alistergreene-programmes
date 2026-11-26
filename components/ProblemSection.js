export default function ProblemSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Dual Outlined Pill Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#051408]" />
            The Core Problem
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            &ldquo;The Squeeze&rdquo;
          </span>
        </div>

        {/* Centered Display Heading */}
        <div className="mx-auto mt-6 max-w-[780px] text-center">
          <h2 className="font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[46px]">
            Middle managers are the backbone of any enterprise—yet{" "}
            <span className="inline-block rounded-lg bg-[#D8F7C6] px-2.5 py-0.5 text-[#051408]">
              70%
            </span>{" "}
            feel caught in the squeeze.
          </h2>
          <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-[1.65] text-[#525B54]">
            Caught between executive expectations and frontline resistance,
            middle management fails when high performers are promoted without
            specific, structured leadership development.
          </p>
        </div>

        {/* 3 Equal-Width White Cards with Soft Mint Bento Visuals */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: The Transition Trap */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5ECE6] bg-white p-6 transition-all duration-300 hover:border-[#93E360] hover:shadow-lg sm:p-7">
            <div>
              {/* Soft Mint Bento Visual Box */}
              <div className="rounded-xl bg-[#F2FAF3] p-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-[#525B54]">
                  <span>Promotion Path</span>
                  <span className="rounded-full bg-[#D8F7C6] px-2.5 py-0.5 text-[#051408]">
                    Gap Risk
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex-1 rounded-lg bg-white p-3 text-center shadow-xs">
                    <p className="text-[11px] font-medium text-[#525B54]">
                      Before
                    </p>
                    <p className="mt-0.5 font-heading text-[13px] font-bold text-[#051408]">
                      Technical Star
                    </p>
                  </div>
                  <svg
                    className="h-4 w-4 shrink-0 text-[#142D25]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                  <div className="flex-1 rounded-lg border border-dashed border-[#142D25]/30 bg-[#051408] p-3 text-center">
                    <p className="text-[11px] font-medium text-[#93E360]">
                      Promoted
                    </p>
                    <p className="mt-0.5 font-heading text-[13px] font-bold text-white">
                      No Playbook
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="mt-6 font-heading text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#051408]">
                The Transition Trap
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#525B54]">
                Technical high performers are often promoted into management
                without structured training on people, processes, or leadership
                dynamics.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#F2FCE9] px-5 py-3 text-[14px] font-bold tracking-[-0.02em] text-[#051408] transition-colors duration-300 hover:bg-[#93E360]"
              >
                See Module 01 &amp; 02
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          {/* Card 2: Strategic Misalignment */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5ECE6] bg-white p-6 transition-all duration-300 hover:border-[#93E360] hover:shadow-lg sm:p-7">
            <div>
              {/* Soft Mint Bento Visual Box */}
              <div className="rounded-xl bg-[#F2FAF3] p-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-[#525B54]">
                  <span>Goal Translation</span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[#051408]">
                    KPI Drift
                  </span>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#051408]">
                    <span>C-Suite Strategy</span>
                    <span>100%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white">
                    <div className="h-2 w-full rounded-full bg-[#142D25]" />
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#525B54]">
                    <span>Operational Execution</span>
                    <span>38%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white">
                    <div className="h-2 w-[38%] rounded-full bg-[#93E360]" />
                  </div>
                </div>
              </div>

              <h3 className="mt-6 font-heading text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#051408]">
                Strategic Misalignment
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#525B54]">
                Executive goals get lost in translation at the operational
                level, causing friction, low engagement, and missed KPIs across
                departments.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#F2FCE9] px-5 py-3 text-[14px] font-bold tracking-[-0.02em] text-[#051408] transition-colors duration-300 hover:bg-[#93E360]"
              >
                See Module 03 &amp; 04
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          {/* Card 3: Burnout & Turnover */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5ECE6] bg-white p-6 transition-all duration-300 hover:border-[#93E360] hover:shadow-lg sm:p-7">
            <div>
              {/* Soft Mint Bento Visual Box */}
              <div className="rounded-xl bg-[#F2FAF3] p-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-[#525B54]">
                  <span>Manager Pressure</span>
                  <span className="rounded-full bg-[#051408] px-2.5 py-0.5 text-[#93E360]">
                    70% Squeeze
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2 pt-2">
                  {[35, 52, 48, 76, 68, 92].map((height, idx) => (
                    <div
                      key={idx}
                      className="flex flex-1 flex-col items-center gap-1"
                    >
                      <div
                        style={{ height: `${Math.round(height * 0.65)}px` }}
                        className={`w-full rounded-t-md ${
                          idx >= 4 ? "bg-[#051408]" : "bg-[#93E360]"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="mt-6 font-heading text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#051408]">
                Burnout &amp; Turnover
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#525B54]">
                Balancing upper-management demands with direct-report realities
                creates decision fatigue, operational bottlenecks, and costly
                attrition.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#enroll"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#F2FCE9] px-5 py-3 text-[14px] font-bold tracking-[-0.02em] text-[#051408] transition-colors duration-300 hover:bg-[#93E360]"
              >
                Equip Your Leaders
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
