"use client";

import { useState } from "react";
import axios from "axios";

const points = [
  "Free site visit and store layout",
  "Matte black, white or wood-finish displays",
  "Night or early-morning fitting for mall stores",
  "1-year warranty and GST invoice",
];

const storeTypes = [
  "Mall or brand store fit-out",
  "Apparel / footwear boutique",
  "Supermarket or grocery store",
  "Beauty, wellness or pharmacy store",
  "Society convenience store",
  "Branded display stands in bulk",
];

const initialFormData = {
  name: "",
  phone: "",
  sector: "",
  size: "",
  type: "",
};

const REQUIRED = ["name", "phone", "type"];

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
      return v ? "" : "Please select what you need.";
    default:
      return "";
  }
};

const field =
  "min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-navy/10";

const fieldError = "!border-red-500 focus:!ring-red-100";

function FieldError({ id, error }) {
  if (!error) return null;
  return (
    <span id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
      {error}
    </span>
  );
}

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
    REQUIRED.forEach((f) => {
      const msg = validateField(f, formData[f]);
      if (msg) newErrors[f] = msg;
    });
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) document.getElementById(`ggn-${firstInvalid}`)?.focus();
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
    const size = formData.size.trim();
    const { type } = formData;
    const sizeText = size ? `${size} sq ft` : "N/A";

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
        // The payload has no store-size field, so it goes in the message
        message: `Gurugram layout enquiry\nStore size: ${sizeText}`,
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

Requirement: ${type}
Sector / mall: ${sector || "N/A"}
Store size: ${sizeText}

I would like a free layout and quote.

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
    <section id="ggn-quote" className="bg-white">
      <div className="section-pad flex flex-wrap items-center gap-10 py-12 sm:py-16 lg:gap-14 lg:py-20">
        {/* Left: copy */}
        <div className="flex min-w-0 flex-[1_1_540px] flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[13px] font-semibold text-orange-700">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Serving Gurugram (Gurgaon), Sohna &amp; Manesar
          </span>

          <h1 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.08] tracking-tight text-navy">
            Retail Display Rack Manufacturer in Gurugram (Gurgaon)
          </h1>

          <p className="text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
            Premium-finish retail display racks for mall stores, brand showrooms and boutiques, made in our own
            factory and fitted by our own team.
          </p>

          <p className="max-w-2xl text-base text-slate-600">
            From Galleria Market and the malls along MG Road to the new high streets on Golf Course Extension Road
            and Dwarka Expressway, Arya Insulation plans, makes and installs retail display racks for Gurugram
            stores. Book a free site visit and get a layout with a fixed quote within 24 hours.
          </p>

          <ul className="grid gap-x-5 gap-y-2.5 text-[15.5px] text-slate-700 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <span className="text-sm text-slate-500">Rated 4.5/5 from 72 users · Manufacturing since 2011</span>
        </div>

        {/* Right: quote form */}
        <div className="min-w-0 flex-[1_1_380px]">
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-[0_20px_40px_rgba(15,37,87,0.10)] sm:p-7">
              <svg viewBox="0 0 24 24" className="h-14 w-14 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12.5l3 3 5-6" />
              </svg>
              <h2 className="text-[22px] font-extrabold text-navy">Thank You!</h2>
              <p className="text-sm text-slate-600">
                Your enquiry has been received. Our team will call you back within 24 hours.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-green-600 px-6 font-semibold text-white transition hover:bg-green-700"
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
              className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_40px_rgba(15,37,87,0.10)] sm:p-7"
            >
              <div>
                <h2 className="text-[22px] font-extrabold text-navy">Plan My Gurugram Store</h2>
                <p className="mt-1 text-sm text-slate-600">Free layout and fixed quote. We call back within 24 hours.</p>
              </div>

              <label htmlFor="ggn-name" className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                <span>Name <span className="text-red-500">*</span></span>
                <input
                  id="ggn-name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "ggn-name-error" : undefined}
                  className={`${field} ${errors.name ? fieldError : ""}`}
                />
                <FieldError id="ggn-name" error={errors.name} />
              </label>

              <label htmlFor="ggn-phone" className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                <span>Mobile / WhatsApp number <span className="text-red-500">*</span></span>
                <input
                  id="ggn-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "ggn-phone-error" : undefined}
                  className={`${field} ${errors.phone ? fieldError : ""}`}
                />
                <FieldError id="ggn-phone" error={errors.phone} />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label htmlFor="ggn-sector" className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                  Sector / mall
                  <input
                    id="ggn-sector"
                    name="sector"
                    value={formData.sector}
                    onChange={handleChange}
                    className={field}
                  />
                </label>
                <label htmlFor="ggn-size" className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                  Store size (sq ft)
                  <input
                    id="ggn-size"
                    name="size"
                    inputMode="numeric"
                    value={formData.size}
                    onChange={handleChange}
                    className={field}
                  />
                </label>
              </div>

              <label htmlFor="ggn-type" className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                <span>What do you need? <span className="text-red-500">*</span></span>
                <select
                  id="ggn-type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.type}
                  aria-describedby={errors.type ? "ggn-type-error" : undefined}
                  className={`${field} ${errors.type ? fieldError : ""}`}
                >
                  <option value="" disabled>Select your requirement</option>
                  {storeTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <FieldError id="ggn-type" error={errors.type} />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="min-h-[54px] rounded-lg bg-brand text-[17px] font-extrabold text-navy transition hover:bg-orange-600 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending…" : "Get My Free Layout & Quote"}
              </button>

              <p role="status" className="text-center text-sm">
                {status ? (
                  <span className="font-semibold text-red-600">{status}</span>
                ) : (
                  <span className="text-slate-500">No charge for the site visit · We never share your number</span>
                )}
              </p>

              <a href="https://wa.me/918587901795" className="text-center text-[14.5px] font-semibold text-navy hover:text-orange-700">
                Prefer WhatsApp? Chat with us →
              </a>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}