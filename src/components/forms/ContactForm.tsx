"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 sm:p-12 rounded-2xl border border-white/10 bg-[#12161a]/60 text-center space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#3aafa9]/15 text-[#3aafa9] border border-[#3aafa9]/35">
          <span className="text-xl">✓</span>
        </div>
        <h3 className="text-2xl font-normal text-[#f1f2ef]">
          Inquiry Transmitted
        </h3>
        <p className="text-sm text-[#9da2a8] max-w-md mx-auto leading-relaxed font-light">
          Thank you for reaching out to Second Raven. A senior software engineer will review your project requirements and respond within 48 business hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="hamol-btn-ghost text-xs mt-4"
        >
          Send another transmission
        </button>
      </div>
    );
  }

  return (
    <form
      className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <span className="hamol-eyebrow text-[#3aafa9]">
          INQUIRY SPECIFICATION
        </span>
        <span className="hamol-eyebrow">ALL DOMAINS</span>
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="Ada Lovelace"
            className="w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none focus:border-[#3aafa9] transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block">
            Work Email *
          </label>
          <input
            type="email"
            required
            placeholder="ada@company.com"
            className="w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none focus:border-[#3aafa9] transition-colors"
          />
        </div>
      </div>

      {/* Organization & Service Domain */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block">
            Organization / Venture
          </label>
          <input
            type="text"
            placeholder="Company or project name"
            className="w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none focus:border-[#3aafa9] transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block">
            Primary Technology Domain *
          </label>
          <select
            className="w-full rounded-xl bg-[#0c1017] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] focus:outline-none focus:border-[#3aafa9] transition-colors"
            defaultValue="mobile"
          >
            <option value="mobile">01. Mobile Application Development</option>
            <option value="web">02. Web Application Development</option>
            <option value="backend">03. Backend Engineering &amp; Cloud Systems</option>
            <option value="ai">04. Applied Artificial Intelligence &amp; Intelligent Systems</option>
            <option value="innovation">05. Software Engineering &amp; Innovation</option>
            <option value="ecosystem">Multi-Domain Ecosystem (Full-Stack)</option>
          </select>
        </div>
      </div>

      {/* Project Details */}
      <div className="space-y-2">
        <label className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block">
          Project Goals &amp; Technical Scope *
        </label>
        <textarea
          rows={5}
          required
          placeholder="Describe what you want to build, existing systems, target platforms, timeline, and key technical considerations..."
          className="w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none focus:border-[#3aafa9] transition-colors resize-none font-light"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          className="hamol-btn-primary w-full text-xs sm:text-sm py-3.5 tracking-wide cursor-pointer justify-center"
        >
          <span>Transmit Project Inquiry</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
        <p className="text-[11px] font-mono text-center text-[#858b91] mt-3">
          ENCRYPTED TRANSMISSION &bull; DIRECT RESPONSE WITHIN 48 HOURS
        </p>
      </div>
    </form>
  );
}
