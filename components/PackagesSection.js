const packages = [
  {
    badge: "Public Cohort",
    title: "Individual Seats",
    subtitle:
      "Ideal for single participants or small team nominations looking to join an upcoming scheduled TMM cohort.",
    highlight: "1–5 Delegates",
    features: [
      "Full 2-Day Intensive Masterclass access",
      "1-week post-training engagement & check-ins",
      "Complete program materials & action-oriented toolkit",
      "Lunch & refreshments included (in-person sessions)",
      "Certificate of Completion in Managerial Excellence",
    ],
    cta: "Nominate Individual Seats",
    dark: false,
  },
  {
    badge: "Most Popular for HR & L&D",
    title: "In-House Corporate Cohort",
    subtitle:
      "Tailored specifically to your company’s culture, industry, and strategic goals for maximum organizational alignment.",
    highlight: "Custom Cohort (6–15+)",
    features: [
      "Includes pre-program Training Needs Assessment (TNA)",
      "Customized case studies reflecting your industry & KPIs",
      "Delivered at your office, preferred venue, or private virtual room",
      "1-week post-training engagement for all cohort leaders",
      "Optional 30/60/90-day post-training impact assessment",
    ],
    cta: "Request Corporate Proposal",
    dark: true,
  },
];

export default function PackagesSection() {
  return (
    <section id="packages" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Pill Badge + Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051408]/12 bg-white px-4 py-1.5 text-[14px] font-medium tracking-[-0.02em] text-[#051408]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70E000]" />
            Enrollment Options
          </span>

          <h2 className="mx-auto mt-5 max-w-[740px] font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#051408] sm:text-[48px]">
            Enrollment Options &amp; Corporate Packages
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.65] text-[#525B54]">
            Choose between enrolling individual leaders in our public cohort or
            commissioning a customized in-house experience for your enterprise.
          </p>
        </div>

        {/* 2 Side-by-Side Soft Mint Cards (Consulix Pricing Signature) */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {packages.map((pkg) => (
            <article
              key={pkg.title}
              className={`flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 sm:p-10 ${
                pkg.dark
                  ? "border-[#051408] bg-[#F0F8F1] shadow-md"
                  : "border-[#E5ECE6] bg-[#F0F8F1]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold ${
                      pkg.dark
                        ? "bg-[#051408] text-[#93E360]"
                        : "bg-[#D8F7C6] text-[#051408]"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[30px] font-bold tracking-[-0.02em] text-[#051408] sm:text-[34px]">
                  {pkg.title}
                </h3>

                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#525B54]">
                  {pkg.subtitle}
                </p>

                <div className="my-7 border-t border-[#051408]/10 pt-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#525B54]">
                    Cohort Format
                  </p>
                  <p className="mt-1 font-display text-[36px] font-extrabold tracking-[-0.03em] text-[#051408]">
                    {pkg.highlight}
                  </p>
                </div>

                {/* Full-Width Dark Pill CTA (Consulix Pricing Signature: border-radius 100px) */}
                <a
                  href="#enroll"
                  className="flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#051408] px-6 text-[14.5px] font-bold tracking-[-0.02em] text-white transition-all duration-300 hover:bg-[#142D25] hover:shadow-md"
                >
                  {pkg.cta}
                  <span aria-hidden="true">→</span>
                </a>

                {/* Included Items */}
                <ul className="mt-8 space-y-3.5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-[15px] leading-snug text-[#051408]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#93E360] text-[#051408]">
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
