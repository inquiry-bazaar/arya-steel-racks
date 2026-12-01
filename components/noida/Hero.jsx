"use client";

import { useState } from "react";
import axios from "axios";

const points = [
  "Ready display packages at one fixed price",
  "Fitted before your opening date",
  "Free site visit across Noida & Greater Noida",
  "1-year warranty and GST invoice",
];

const shopTypes = [
  "Garment / boutique",
  "Cosmetics & gift shop",
  "Footwear store",
  "Pharmacy / medical store",
  "Grocery / kirana store",
  "Other retail shop",
];

// [id, label, type, state key]
const fields = [
  ["n-name", "Name", "text", "name"],
  ["n-phone", "Mobile / WhatsApp number", "tel", "phone"],
  ["n-sector", "Sector / market", "text", "sector"],
  ["n-date", "Planned opening", "date", "date"],
];

const initialFormData = {
  name: "",
  phone: "",
  sector: "",
  date: "",
  type: "",
};

const validateField = (name, value) => {
  const v = value.trim();
  switch (name) {
    case "name":
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Name is too short.";
      return "";
    case "phone":
      if (!v) return "Please enter your phone number.";
      if (!/^\d+$/.test(v)) return "Use digits only.";
      if (v.length !== 10) return "Phone number must be exactly 10 digits.";
      if (!/^[6-9]/.test(v)) return "Mobile number must start with 6, 7, 8 or 9.";
      return "";
    case "type":
      return v ? "" : "Please select your type of shop.";
    default:
      return "";
  }
};

const REQUIRED = ["name", "phone", "type"];

const inputClass =
  "min-h-[46px] w-full rounded-lg border border-gray-300 px-3 font-normal focus:border-navy focus:outline-none";

export default function Hero() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Phone: digits only, max 10
    if (name === "phone") value = value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    REQUIRED.forEach((field) => {
      const msg = validateField(field, formData[field]);
      if (msg) newErrors[field] = msg;
    });
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) document.getElementById(`n-${firstInvalid}`)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setLoading(true);
    setStatus("");

    const name = formData.name.trim();
    const phone = formData.phone;
    const sector = formData.sector.trim();
    const { date, type } = formData;

    try {
      const websiteUrl = window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl,
        platformEmail: "aryaindustry36@gmail.com",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        name,
        phone,
        email: "N/A", // this form has no email field
        place: sector || "N/A",
        product: type,
        // The payload has no opening-date field, so it goes in the message
        message: `Noida quote enquiry\nPlanned opening: ${date || "N/A"}`,
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (!data?.success) {
        setStatus("❌ Failed to send. Please try again.");
        return;
      }

      const whatsappText = `Hi, I am ${name}.

Shop type: ${type}
Sector / market: ${sector || "N/A"}
Planned opening: ${date || "N/A"}

I would like a display package price.

Contact: ${phone}`;

      const waUrl = `https://wa.me/918587901795?text=${encodeURIComponent(
        whatsappText
      )}`;

      setWhatsappUrl(waUrl);
      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});

      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }, 1000);
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("❌ Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="noida-quote" className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-11 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full border border-navy px-4 py-1.5 text-[13px] font-semibold">
            Noida · Greater Noida · Noida Extension
          </span>
          <h1 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.1] tracking-tight text-navy">
            Retail Display Rack Manufacturer in Noida
          </h1>
          <p className="text-[19px] text-gray-600">
            Fixed-price retail display rack packages for garment, pharmacy, cosmetic and grocery shops, fitted before
            your opening day.
          </p>
          <p className="text-[14.5px] text-gray-600">
            New shops open every month in Sector 18, Noida Extension&apos;s societies and the markets along the
            Noida–Greater Noida Expressway. Arya Insulation designs, makes and fits retail display racks that show your
            products well and are ready on time, with a free site visit and a fixed quote within 24 hours.
          </p>
          <ul className="grid w-full gap-x-5 gap-y-3 text-[15.5px] sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="font-bold text-brand">✓</span>
                {point}
              </li>
            ))}
          </ul>
          <p className="text-[14.5px] text-gray-600">
            <span aria-hidden="true" className="text-brand">★ </span>
            Rated 4.5/5 from 72 users · Manufacturing since 2011
          </p>
        </div>

        {submitted ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-2xl border border-t-4 border-gray-200 border-t-brand bg-white p-6 text-center shadow-xl">
            <span aria-hidden="true" className="text-5xl text-green-500">✓</span>
            <h2 className="text-[22px] font-extrabold text-navy">Thank You!</h2>
            <p className="text-sm text-gray-600">
              Your enquiry has been received. Our team will get in touch with you shortly.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-green-600 px-6 font-semibold text-white"
            >
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="min-h-[44px] px-4 text-sm font-semibold text-navy underline"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-3.5 rounded-2xl border border-t-4 border-gray-200 border-t-brand bg-white p-6 shadow-xl"
          >
            <h2 className="text-[22px] font-extrabold text-navy">Get a Display Package for My Shop</h2>
            <span className="text-sm text-gray-600">Tell us your opening date and we&apos;ll plan backwards from it.</span>

            {fields.map(([id, label, type, key]) => (
              <label key={id} htmlFor={id} className="flex flex-col gap-1.5 text-sm font-semibold">
                <span>
                  {label}
                  {REQUIRED.includes(key) && <span className="text-red-500"> *</span>}
                </span>
                <input
                  id={id}
                  name={key}
                  type={type}
                  value={formData[key]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete={key === "name" ? "name" : key === "phone" ? "tel" : undefined}
                  inputMode={key === "phone" ? "numeric" : undefined}
                  maxLength={key === "phone" ? 10 : undefined}
                  min={key === "date" ? new Date().toISOString().split("T")[0] : undefined}
                  aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? `${id}-error` : undefined}
                  className={`${inputClass} ${errors[key] ? "!border-red-500" : ""}`}
                />
                {errors[key] && (
                  <span id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
                    {errors[key]}
                  </span>
                )}
              </label>
            ))}

            <label htmlFor="n-type" className="flex flex-col gap-1.5 text-sm font-semibold">
              <span>
                Type of shop <span className="text-red-500">*</span>
              </span>
              <select
                id="n-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!errors.type}
                aria-describedby={errors.type ? "n-type-error" : undefined}
                className={`${inputClass} bg-white ${errors.type ? "!border-red-500" : ""}`}
              >
                <option value="" disabled>Select type of shop</option>
                {shopTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.type && (
                <span id="n-type-error" role="alert" className="text-sm font-medium text-red-600">
                  {errors.type}
                </span>
              )}
            </label>

            {status && (
              <p role="alert" className="text-center text-[15px] font-semibold text-red-600">
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-orange justify-center disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Get My Package Price"}
            </button>
            <span className="text-center text-[13px] text-gray-600">Free site visit · No obligation to order</span>
            <a href="https://wa.me/918587901795" className="text-center text-sm font-semibold underline">
              Prefer WhatsApp? Chat with us →
            </a>
          </form>
        )}
      </div>
    </section>
  );
}