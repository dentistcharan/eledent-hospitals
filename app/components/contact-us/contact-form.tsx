"use client";

import { useRef, useState } from "react";
import type { FC } from "react";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { CLINIC_LOCATIONS } from "@/lib/clinic-locations";

type Status = "idle" | "submitting" | "success" | "error";

const ContactForm: FC = () => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locationId, setLocationId] = useState("");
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

    if (!locationId) {
      setErrorMessage("Please choose a location.");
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
          locationId,
          locationName: locationId,
          captchaToken,
          pageUrl: window.location.href,
          pageName: "Contact Us",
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
      setLocationId("");
      recaptchaRef.current?.reset();
      router.push("/thankyou");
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
      <div className="flex flex-col items-center justify-center text-center py-14 bg-white rounded-[20px] shadow-2xl">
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
        <p className="text-sm text-gray-600 max-w-[320px]">
          Your appointment request has been received. Our team will contact you shortly to confirm.
        </p>
      </div>
    );
  }

  return (
    <section className="px-4 sm:px-8 lg:px-24 py-10 lg:py-16 bg-[#f4f4f4]">
      <div className="mx-auto max-w-3xl">
        <form onSubmit={handleSubmit} className="bg-white rounded-[20px] shadow-2xl p-6 sm:p-10">
          <h3 className="lg:text-2xl text-xl font-semibold text-gray-800 text-center">
            Book An Appointment
          </h3>
          <p className="text-sm text-gray-600 text-center mt-2 mb-7">
            Share your details and preferred location, our team will confirm your slot by phone.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClasses}>Full Name *</label>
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
              <label className={labelClasses}>Mobile *</label>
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

            <div>
              <label className={labelClasses}>Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className={inputClasses}
                maxLength={150}
                required
              />
            </div>

            <div>
              <label className={labelClasses}>Location *</label>
              <select value={locationId} onChange={(e) => setLocationId(e.target.value)} className={`${inputClasses} appearance-none`} required>
                <option value="">Please Select</option>
                {CLINIC_LOCATIONS.map((clinic) => (
                  <option key={clinic} value={clinic}>{clinic}</option>
                ))}
              </select>
            </div>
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
              {status === "submitting" ? "Submitting..." : "Book Appointment"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
