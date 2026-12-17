"use client";

import { useRef, useState } from "react";
import type { FC } from "react";
import ReCAPTCHA from "react-google-recaptcha";

type LeadFormProps = {
  /** Identifies which section/placement of the site this form lives in, e.g. "Website Popup Form". Saved to the leads sheet alongside the page URL. */
  section: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  /** Use "compact" for narrow placements like the blog sidebar card. */
  variant?: "full" | "compact";
  onSuccess?: () => void;
  className?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

function getUtmParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const pick = (key: string) => params.get(key) || undefined;
  return {
    utmSource: pick("utm_source"),
    utmMedium: pick("utm_medium"),
    utmCampaign: pick("utm_campaign"),
    utmTerm: pick("utm_term"),
    utmContent: pick("utm_content"),
    gclid: pick("gclid"),
  };
}

const LeadForm: FC<LeadFormProps> = ({
  section,
  title = "Book An Appointment",
  subtitle,
  submitLabel = "Book Appointment",
  variant = "full",
  onSuccess,
  className = "",
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const inputClasses =
    "w-full bg-white rounded-full px-6 py-3 text-sm text-gray-800 outline-none shadow-[0_2px_20px_rgba(0,0,0,0.12)] focus:ring-2 focus:ring-[#F37021] transition";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(trimmedPhone)) {
      setErrorMessage("Please enter a valid 10 digit phone number.");
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    let captchaToken: string | null = null;
    if (siteKey) {
      captchaToken = recaptchaRef.current?.getValue() || null;
      if (!captchaToken) {
        setErrorMessage("Please verify that you are not a robot.");
        return;
      }
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: email.trim(),
          message: message.trim(),
          section,
          pageName: section,
          pageUrl: window.location.href,
          captchaToken,
          ...getUtmParams(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      recaptchaRef.current?.reset();
      onSuccess?.();
      window.location.assign("/thankyou");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
      recaptchaRef.current?.reset();
    }
  }

  if (status === "success") {
    return (
      <div className={`flex flex-col items-center justify-center text-center py-10 ${className}`}>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F37021]/10 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="#F37021"
            className="h-8 w-8"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Thank You!</h3>
        <p className="text-sm text-gray-600 max-w-[280px]">
          Your request has been received. Our team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      {title && (
        <h3 className="lg:text-2xl text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      )}
      {subtitle && <p className="text-sm text-gray-600 mb-5">{subtitle}</p>}

      <div className={`grid gap-4 ${title ? "mt-5" : ""} ${variant === "full" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
        <div>
          <label className={labelClasses}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className={inputClasses}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label className={labelClasses}>Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="10 Digit Phone Number"
            className={inputClasses}
            maxLength={10}
            required
          />
        </div>
      </div>

      <div className="mt-4">
        <label className={labelClasses}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address (optional)"
          className={inputClasses}
          maxLength={150}
        />
      </div>

      <div className="mt-4">
        <label className={labelClasses}>Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your concern (optional)"
          rows={variant === "full" ? 3 : 2}
          className="w-full bg-white rounded-2xl px-4 py-3 text-sm text-gray-800 outline-none resize-none shadow-[0_2px_20px_rgba(0,0,0,0.12)] focus:ring-2 focus:ring-[#F37021] transition"
          maxLength={1000}
        />
      </div>

      {siteKey && (
        <div className="mt-4 flex justify-center">
          <ReCAPTCHA ref={recaptchaRef} sitekey={siteKey} />
        </div>
      )}

      {errorMessage && (
        <p className="mt-3 text-center text-sm font-medium text-red-600">{errorMessage}</p>
      )}

      <div className="flex justify-center mt-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-[#F37021] text-white px-10 py-3 rounded-full text-sm font-semibold shadow-lg hover:scale-105 transition disabled:opacity-60 disabled:hover:scale-100"
        >
          {status === "submitting" ? "Submitting..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;
