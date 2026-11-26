const partnerPillars = [
  {
    title: "Practitioner-Led Facilitation",
    description:
      "Taught by experienced management consultants and industry veterans with real-world corporate track records.",
    cta: "Executive Faculty",
    icon: (
      <svg
        className="h-8 w-8 text-[#051408]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Contextualized Case Studies",
    description:
      "Real African and global business scenarios that reflect local market realities and organizational nuances.",
    cta: "Real-World Scenarios",
    icon: (
      <svg
        className="h-8 w-8 text-[#051408]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    title: "Action-Oriented Toolkit",
    description:
      "Participants walk away with customizable templates, frameworks, and job aids for immediate workplace application.",
    cta: "Ready-to-Use Templates",
    icon: (
      <svg
        className="h-8 w-8 text-[#051408]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Post-Training Impact Assessment",
    description:
      "Optional 30/60/90-day follow-up evaluations to track workplace implementation and measurable ROI for sponsors.",
    cta: "30/60/90-Day ROI",
    icon: (
      <svg
        className="h-8 w-8 text-[#051408]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

export default function WhyPartnerSection() {
  return (
    <section className="bg-[#051408] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Translucent Dark Pill Badges with Lime Dots */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93E360]" />
            Why Alister Greene
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93E360]" />
            Built for Measurable ROI
          </span>
        </div>

        {/* Centered White Display Heading */}
        <div className="mx-auto mt-6 max-w-[740px] text-center">
          <h2 className="font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-[48px]">
            Why Partner with Alister Greene?
          </h2>
          <p className="mx-auto mt-4 max-w-[580px] text-[16px] leading-[1.65] text-white/65">
            Practical executive education grounded in African and global
            corporate realities—not abstract classroom theory.
          </p>
        </div>

        {/* 4 Elevated Dark Surface Cards (#0E2112) with Bright Lime Icon Circles */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partnerPillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group flex flex-col items-center justify-between rounded-2xl border border-white/8 bg-[#0E2112] p-7 text-center transition-all duration-300 hover:border-[#93E360]/40 hover:bg-[#122917]"
            >
              <div className="flex flex-col items-center">
                {/* Bright Lime Icon Circle (~84px) */}
                <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#93E360] shadow-md transition-transform duration-300 group-hover:scale-105">
                  {pillar.icon}
                </div>

                <h3 className="mt-6 font-heading text-[21px] font-semibold leading-snug tracking-[-0.02em] text-white">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.65] text-white/65">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-7 w-full">
                <a
                  href="#enroll"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#294E19] px-5 py-3 text-[13.5px] font-bold tracking-[-0.02em] text-white transition-colors duration-300 hover:bg-[#93E360] hover:text-[#051408]"
                >
                  {pillar.cta}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
