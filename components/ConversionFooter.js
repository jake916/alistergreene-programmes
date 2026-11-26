"use client";

import { useState } from "react";

const initialForm = {
  fullName: "",
  workEmail: "",
  phone: "",
  companyName: "",
  jobTitle: "",
  delegates: "1-5",
  delivery: "In-Person",
};

export default function ConversionFooter() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative bg-[#051408] text-white">
      {/* Overlapping Fresh Lime Conversion Section (Consulix Pre-Footer Overlap Signature) */}
      <section id="enroll" className="relative z-10 -mt-28 px-5 sm:-mt-32 sm:px-8">
        <div className="lime-banner-pattern mx-auto max-w-[1280px] rounded-3xl p-6 text-[#051408] shadow-2xl sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: CTA Headline & Direct Contact Details */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#051408]/10 px-4 py-1.5 text-[13.5px] font-bold tracking-[-0.02em] text-[#051408]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#051408]" />
                Inquire / Nominate Your Team
              </span>

              <h2 className="mt-5 font-display text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#051408] sm:text-[42px]">
                Empower Your Middle Leadership to Deliver Extraordinary Results.
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.6] text-[#051408]/80">
                Complete the form to nominate delegates, request an in-house
                corporate proposal, or receive the full TMM course brochure &amp;
                syllabus.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-8 space-y-3.5">
                <a
                  href="mailto:info@alistergreene.com"
                  className="flex items-center gap-3.5 rounded-xl bg-white/60 p-4 backdrop-blur-xs transition-colors hover:bg-white/85"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#051408] text-[#93E360]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#051408]/70">
                      Email
                    </p>
                    <p className="text-[15px] font-bold text-[#051408]">
                      info@alistergreene.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+2347080120979"
                  className="flex items-center gap-3.5 rounded-xl bg-white/60 p-4 backdrop-blur-xs transition-colors hover:bg-white/85"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#051408] text-[#93E360]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#051408]/70">
                      Phone
                    </p>
                    <p className="text-[15px] font-bold text-[#051408]">
                      +234 708 012 0979
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl bg-white/60 p-4 backdrop-blur-xs">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#051408] text-[#93E360]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#051408]/70">
                      Location
                    </p>
                    <p className="text-[14.5px] font-semibold leading-snug text-[#051408]">
                      2 Tunde Gafar Close, Adeniyi Jones, Ikeja, Lagos, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: White Conversion Form Card */}
            <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D8F7C6] text-[#051408]">
                    <svg
                      className="h-8 w-8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="mt-5 font-display text-[26px] font-bold text-[#051408]">
                    Inquiry Received, {formData.fullName}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-relaxed text-[#525B54]">
                    Thank you for nominating your team ({formData.delegates}{" "}
                    delegates, {formData.delivery}). An Alister Greene advisor
                    will reach out to{" "}
                    <strong className="text-[#051408]">
                      {formData.workEmail}
                    </strong>{" "}
                    with cohort dates and the full TMM syllabus.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(initialForm);
                    }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#051408] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#142D25]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#051408]/8 pb-4">
                    <h3 className="font-heading text-[22px] font-bold tracking-[-0.02em] text-[#051408]">
                      Inquire / Nominate Your Team
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#525B54]">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Full Name*
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Tunde Balogun"
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="workEmail"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Work Email*
                      </label>
                      <input
                        id="workEmail"
                        name="workEmail"
                        type="email"
                        required
                        value={formData.workEmail}
                        onChange={handleChange}
                        placeholder="tunde@company.com"
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Phone Number*
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 800 000 0000"
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Company Name*
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Organization name"
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="jobTitle"
                      className="block text-[13px] font-semibold text-[#051408]"
                    >
                      Job Title / Role*
                    </label>
                    <input
                      id="jobTitle"
                      name="jobTitle"
                      type="text"
                      required
                      value={formData.jobTitle}
                      onChange={handleChange}
                      placeholder="e.g. Head of HR / L&D Manager / Operations Lead"
                      className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegates"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Number of Delegates
                      </label>
                      <select
                        id="delegates"
                        name="delegates"
                        value={formData.delegates}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      >
                        <option value="1-5">1–5 Delegates</option>
                        <option value="6-15">6–15 Delegates</option>
                        <option value="15+ Corporate Cohort">
                          15+ Corporate Cohort
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="delivery"
                        className="block text-[13px] font-semibold text-[#051408]"
                      >
                        Delivery Preference
                      </label>
                      <select
                        id="delivery"
                        name="delivery"
                        value={formData.delivery}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-[#051408]/15 bg-[#F9FCF9] px-3.5 py-2.5 text-[14.5px] text-[#051408] outline-none transition-colors focus:border-[#142D25] focus:bg-white"
                      >
                        <option value="In-Person">In-Person</option>
                        <option value="Virtual">Virtual</option>
                        <option value="On-Premise">On-Premise</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#051408] px-6 text-[15px] font-bold tracking-[-0.02em] text-white transition-all duration-300 hover:bg-[#142D25] hover:shadow-lg"
                  >
                    Submit Inquiry &amp; Download Syllabus
                    <span className="text-[#93E360]" aria-hidden="true">
                      →
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Obsidian-Forest Dark Footer (#051408) */}
      <footer className="mx-auto max-w-[1280px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand Logo */}
          <div>
            <a
              href="#"
              className="inline-flex items-center transition-opacity hover:opacity-90"
            >
              <img
                src="/gfdsa-1.png"
                alt="Alister Greene Limited"
                className="h-24 w-auto object-contain sm:h-28"
              />
            </a>
            <p className="mt-3 text-[14px] leading-relaxed text-white/60">
              Executive management consulting &amp; leadership development built
              for measurable organizational performance.
            </p>
          </div>

          {/* Col 2: Get in touch (Address) */}
          <div>
            <h3 className="font-heading text-[16px] font-bold text-white">
              Get in touch
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">
              2 Tunde Gafar Close, Adeniyi Jones,
              <br />
              Ikeja, Lagos, Nigeria
            </p>
          </div>

          {/* Col 3: Need support? */}
          <div>
            <h3 className="font-heading text-[16px] font-bold text-white">
              Need support?
            </h3>
            <div className="mt-3 space-y-2 text-[14.5px] text-white/65">
              <p>
                <a
                  href="tel:+2347080120979"
                  className="transition-colors hover:text-[#93E360]"
                >
                  +234 708 012 0979
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@alistergreene.com"
                  className="transition-colors hover:text-[#93E360]"
                >
                  info@alistergreene.com
                </a>
              </p>
            </div>
          </div>

          {/* Col 4: Program Navigation */}
          <div>
            <h3 className="font-heading text-[16px] font-bold text-white">
              The Middle Manager
            </h3>
            <ul className="mt-3 space-y-2 text-[14.5px] text-white/65">
              <li>
                <a
                  href="#overview"
                  className="transition-colors hover:text-[#93E360]"
                >
                  Program Overview
                </a>
              </li>
              <li>
                <a
                  href="#curriculum"
                  className="transition-colors hover:text-[#93E360]"
                >
                  4-Module Curriculum
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="transition-colors hover:text-[#93E360]"
                >
                  Corporate Packages
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-[#93E360]"
                >
                  Client Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-7 text-[13.5px] text-white/55 sm:flex-row">
          <div className="flex flex-wrap items-center gap-6">
            <a href="#overview" className="hover:text-white">
              Overview
            </a>
            <a href="#curriculum" className="hover:text-white">
              Curriculum
            </a>
            <a href="#audience" className="hover:text-white">
              Audience
            </a>
            <a href="#packages" className="hover:text-white">
              Packages
            </a>
            <a href="#enroll" className="hover:text-white">
              Enroll
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} Alister Greene Consulting. All rights
            reserved.
          </p>
        </div>
      </footer>

      {/* Floating Circular Back-to-Top Button (Consulix Pine Circle Signature) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#142D25] text-white shadow-lg ring-1 ring-white/15 transition-all duration-300 hover:bg-[#70E000] hover:text-[#051408]"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </div>
  );
}
