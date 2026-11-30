"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, AlertCircle, RefreshCw } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

interface FormState {
  name: string;
  email: string;
  organization: string;
  domain: string;
  message: string;
  website_check: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  organization: "",
  domain: "mobile",
  message: "",
  website_check: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formLoadTime] = useState<number>(() => Date.now());
  const isSubmittingRef = useRef<boolean>(false);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};

    const name = formData.name ? formData.name.trim() : "";
    const email = formData.email ? formData.email.trim() : "";
    const message = formData.message ? formData.message.trim() : "";

    if (!name || name.length < 2) {
      errors.name = "Please provide your full name (minimum 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      errors.email = "Please provide your work email address.";
    } else if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid work email format.";
    }

    if (!message || message.length < 10) {
      errors.message = "Please describe your project scope (minimum 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "submitting" || isSubmittingRef.current) {
      return;
    }

    if (!validateClient()) {
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          organization: formData.organization.trim(),
          domain: formData.domain,
          message: formData.message.trim(),
          honeypot: formData.website_check,
          form_load_time: formLoadTime,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("success");
      } else {
        setStatus("error");

        setErrorMessage(
          data?.error ||
            "Unable to transmit inquiry. Please contact us directly at " +
              BRAND_CONFIG.contact.email +
              " or via WhatsApp."
        );

        if (data?.errors) {
          setFieldErrors(data.errors);
        }
      }
    } catch {
      setStatus("error");

      setErrorMessage(
        "Network connection interrupted. Please transmit your brief directly to " +
          BRAND_CONFIG.contact.email +
          " or reach out via WhatsApp."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_STATE);
    setStatus("idle");
    setErrorMessage(null);
    setFieldErrors({});
    isSubmittingRef.current = false;
  };

  if (status === "success") {
    return (
      <div className="p-8 sm:p-12 rounded-2xl border border-white/10 bg-[#12161a]/60 text-center space-y-4 animate-in fade-in duration-300">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#3aafa9]/15 text-[#3aafa9] border border-[#3aafa9]/35">
          <span className="text-xl">✓</span>
        </div>

        <h3 className="text-2xl font-normal text-[#f1f2ef]">
          Inquiry Transmitted
        </h3>

        <p className="text-base text-[#f1f2ef] max-w-md mx-auto leading-relaxed font-light">
          Your inquiry has been successfully transmitted. Thank you for contacting FyreGoose.
        </p>

        <p className="text-xs text-[#858b91] font-mono">
          DISPATCH CONFIRMED &bull; {BRAND_CONFIG.contact.email}
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="hamol-btn-ghost text-xs mt-4 cursor-pointer"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action="#"
      method="POST"
      className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <span className="hamol-eyebrow text-[#3aafa9]">
          INQUIRY SPECIFICATION
        </span>

        <span className="hamol-eyebrow">ALL DOMAINS</span>
      </div>

      {/* Error Banner */}
      {status === "error" && errorMessage && (
        <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-200 text-xs sm:text-sm space-y-2.5">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />

            <p className="leading-relaxed">{errorMessage}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 border-t border-rose-500/20 text-xs font-mono">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                BRAND_CONFIG.contact.email
              )}&su=${encodeURIComponent(
                "Project Inquiry from FyreGoose Website"
              )}&body=${encodeURIComponent(
                `Hello FyreGoose Team,

I would like to discuss a potential project.

Name: ${formData.name}
Email: ${formData.email}
Organization: ${formData.organization}
Technology Domain: ${formData.domain}

Project Scope:
${formData.message}

Best regards,
${formData.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3aafa9] hover:underline"
            >
              ✉ Open Gmail &rarr;
            </a>

            <a
              href={BRAND_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25d366] hover:underline"
            >
              Chat on WhatsApp &rarr;
            </a>
          </div>
        </div>
      )}

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="inquiry-name"
            className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block"
          >
            Name *
          </label>

          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            disabled={status === "submitting"}
            placeholder="Ada Lovelace"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });

              if (fieldErrors.name) {
                setFieldErrors({ ...fieldErrors, name: "" });
              }
            }}
            className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none transition-colors ${
              fieldErrors.name
                ? "border-rose-500/60 focus:border-rose-400"
                : "border-white/[0.08] focus:border-[#3aafa9]"
            }`}
          />

          {fieldErrors.name && (
            <p className="text-[11px] font-mono text-rose-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="inquiry-email"
            className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block"
          >
            Work Email *
          </label>

          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            disabled={status === "submitting"}
            placeholder="ada@company.com"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });

              if (fieldErrors.email) {
                setFieldErrors({ ...fieldErrors, email: "" });
              }
            }}
            className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none transition-colors ${
              fieldErrors.email
                ? "border-rose-500/60 focus:border-rose-400"
                : "border-white/[0.08] focus:border-[#3aafa9]"
            }`}
          />

          {fieldErrors.email && (
            <p className="text-[11px] font-mono text-rose-400">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      {/* Organization & Service Domain */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="inquiry-org"
            className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block"
          >
            Organization / Venture
          </label>

          <input
            id="inquiry-org"
            name="organization"
            type="text"
            disabled={status === "submitting"}
            placeholder="Company or project name"
            value={formData.organization}
            onChange={(e) =>
              setFormData({ ...formData, organization: e.target.value })
            }
            className="w-full rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none focus:border-[#3aafa9] transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="inquiry-domain"
            className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block"
          >
            Primary Technology Domain *
          </label>

          <select
            id="inquiry-domain"
            name="domain"
            disabled={status === "submitting"}
            className="w-full rounded-xl bg-[#0c1017] border border-white/[0.08] px-4 py-3 text-sm text-[#f1f2ef] focus:outline-none focus:border-[#3aafa9] transition-colors"
            value={formData.domain}
            onChange={(e) =>
              setFormData({ ...formData, domain: e.target.value })
            }
          >
            <option value="mobile">01 // Mobile Application Engineering</option>
            <option value="web">02 // Modern Web Application Engineering</option>
            <option value="backend">03 // Backend &amp; Cloud Systems</option>
            <option value="ai">04 // Applied AI &amp; Intelligent Systems</option>
            <option value="innovation">05 // Software Engineering &amp; Innovation</option>
            <option value="ecosystem">Multi-Domain Ecosystem (Full-Stack)</option>
          </select>
        </div>
      </div>

      {/* Project Details */}
      <div className="space-y-2">
        <label
          htmlFor="inquiry-message"
          className="text-xs font-mono text-[#9da2a8] uppercase tracking-wider block"
        >
          Inquiry Details *
        </label>

        <textarea
          id="inquiry-message"
          name="message"
          rows={5}
          required
          disabled={status === "submitting"}
          placeholder="Describe what you want to build, existing systems, target platforms, timeline, and key technical considerations..."
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });

            if (fieldErrors.message) {
              setFieldErrors({ ...fieldErrors, message: "" });
            }
          }}
          className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-[#f1f2ef] placeholder-[#64748b] focus:outline-none transition-colors resize-none font-light ${
            fieldErrors.message
              ? "border-rose-500/60 focus:border-rose-400"
              : "border-white/[0.08] focus:border-[#3aafa9]"
          }`}
        />

        {fieldErrors.message && (
          <p className="text-[11px] font-mono text-rose-400">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Invisible Anti-Spam Trap */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          opacity: 0,
          height: 0,
          width: 0,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <label htmlFor="website_security_token">
          Security Token (Leave Empty)
        </label>

        <input
          id="website_security_token"
          name="security_check"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_check}
          onChange={(e) =>
            setFormData({ ...formData, website_check: e.target.value })
          }
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          onClick={(e) => {
            if (status === "submitting") {
              e.preventDefault();
            }
          }}
          className="hamol-btn-primary w-full text-xs sm:text-sm py-3.5 tracking-wide cursor-pointer justify-center disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <span className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Transmitting Inquiry...</span>
            </span>
          ) : (
            <>
              <span>Transmit Project Inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-[11px] font-mono text-center text-[#858b91] mt-3">
          DIRECT TRANSMISSION &bull; CONFIDENTIAL REVIEW
        </p>
      </div>
    </form>
  );
}