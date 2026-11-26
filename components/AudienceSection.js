const audienceProfiles = [
  {
    tag: "Departmental Leaders",
    title: "Mid-Level Managers & Department Heads",
    description:
      "Overseeing teams, budgets, and departmental deliverables while translating boardroom goals into action.",
    icon: (
      <svg
        className="h-6 w-6 text-[#142D25]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    tag: "First-Time & Newly Promoted",
    title: "Newly Promoted Senior Supervisors & Unit Leaders",
    description:
      "Stepping into expanded leadership responsibilities who need structured people and performance frameworks.",
    icon: (
      <svg
        className="h-6 w-6 text-[#142D25]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m12 19 7-7 3 3-7 7-3-3z" />
        <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="m2 2 7.586 7.586" />
      </svg>
    ),
  },
  {
    tag: "Succession Pipeline",
    title: "High-Potential (HiPo) Talent",
    description:
      "Top performers being groomed for succession into middle-to-senior leadership roles across the enterprise.",
    icon: (
      <svg
        className="h-6 w-6 text-[#142D25]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    tag: "Corporate Sponsors",
    title: "HR & L&D Directors",
    description:
      "Seeking a structured, corporate-tailored management development path for internal cohorts with clear ROI.",
    icon: (
      <svg
        className="h-6 w-6 text-[#142D25]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function AudienceSection() {
  return (
    <section id="audience" className="mint-section-gradient py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column (~44%): Executive Summary + Bright Lime CTA */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            Target Audience
          </span>

          <h2 className="mt-5 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[46px]">
            Who Should Attend TMM?
          </h2>

          <p className="mt-5 text-[16px] leading-[1.65] text-[#525B54]">
            Designed specifically for the leaders who bridge executive strategy
            and daily operational delivery—and the HR &amp; L&amp;D sponsors
            investing in their growth.
          </p>

          <div className="mt-8">
            <a
              href="#enroll"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#93E360] px-7 py-4 text-[15px] font-bold tracking-[-0.02em] text-[#051408] transition-all duration-300 hover:bg-[#70E000] hover:shadow-md"
            >
              Nominate Your Cohort
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right Column (~56%): 2×2 Hairline-Bordered Matrix (Consulix Stats Matrix Signature) */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#051408]/10 bg-white/75 backdrop-blur-sm sm:grid-cols-2">
            {audienceProfiles.map((profile, idx) => (
              <div
                key={profile.title}
                className={`flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-white sm:p-8 ${
                  idx % 2 === 0 ? "sm:border-r sm:border-[#051408]/10" : ""
                } ${idx < 2 ? "border-b border-[#051408]/10" : ""} ${
                  idx === 2 ? "border-b border-[#051408]/10 sm:border-b-0" : ""
                }`}
              >
                <div>
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#525B54]">
                    {profile.tag}
                  </span>
                  <h3 className="mt-3 font-heading text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#051408]">
                    {profile.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#525B54]">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="font-display text-[13px] font-bold text-[#142D25]">
                    0{idx + 1} / Profile
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D8F7C6]">
                    {profile.icon}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
