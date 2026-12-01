"use client";

import { useState } from "react";
import axios from "axios";

const points = [
  "Free site visit and display layout in Delhi",
  "Steel thickness written on the quote",
  "Fitted by our own team, not contractors",
  "1-year warranty and GST invoice",
];

const shopTypes = [
  "Garment / saree showroom",
  "Footwear store",
  "Pharmacy / medical store",
  "Cosmetics / gift shop",
  "Grocery / supermarket",
  "Other retail shop",
];

// [id, label, type]  (id doubles as the state key)
const fields = [
  ["name", "Name", "text"],
  ["phone", "Mobile / WhatsApp number", "tel"],
  ["area", "Market / area in Delhi", "text"],
  ["size", "Shop size (sq ft)", "text"],
];

const initialFormData = {
  name: "",
  phone: "",
  area: "",
  size: "",
  shopType: "",
};

const REQUIRED = ["name", "phone", "shopType"];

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
    case "shopType":
      return v ? "" : "Please select your type of shop.";
    default:
      return "";
  }
};

const inputClass =
  "min-h-[46px] w-full rounded-lg border border-gray-300 px-3 font-normal focus:border-navy focus:outline-none";

export default function HeroLeadForm() {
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
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setLoading(true);
    setStatus("");

    const name = formData.name.trim();
    const phone = formData.phone;
    const area = formData.area.trim();
    const size = formData.size.trim();
    const { shopType } = formData;

    try {
      const websiteUrl = window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl,
        platformEmail: "aryaindustry36@gmail.com",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        name,
        phone,
        email: "N/A", // this form has no email field
        place: area || "N/A",
        product: shopType,
        // The payload has no shop-size field, so it goes in the message
        message: `Delhi layout enquiry\nShop size: ${size ? `${size} sq ft` : "N/A"}`,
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

Shop type: ${shopType}
Market / area: ${area || "N/A"}
Shop size: ${size ? `${size} sq ft` : "N/A"}

I would like a free display layout and quote.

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
    <section id="delhi-quote" className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-11 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full border border-navy px-4 py-1.5 text-[13px] font-semibold">Serving all of Delhi</span>
          <h1 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.1] tracking-tight text-navy">
            Retail Display Rack Manufacturer in Delhi
          </h1>
          <p className="text-[19px] text-gray-600">
            Get a free display layout for your Delhi shop within 24 hours, then retail display racks delivered and
            fitted in about 7–10 days.
          </p>
          <p className="text-[14.5px] text-gray-600">
            Arya Insulation makes retail display racks in its own factory and fits them across Delhi, from Karol Bagh
            and Lajpat Nagar to Rohini, Rajouri Garden and Nehru Place. You see the layout and the full price before
            you pay anything.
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
            <span className="mr-2 text-lg text-brand" role="img" aria-label="Star rating">★★★★★</span>
            Rated 4.5/5 from 72 users · Manufacturing since 2011
          </p>
        </div>

        {submitted ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-2xl border border-t-4 border-gray-200 border-t-brand bg-white p-6 text-center shadow-xl">
            <span aria-hidden="true" className="text-5xl text-green-500">✓</span>
            <h2 className="text-[22px] font-extrabold text-navy">Thank You!</h2>
            <p className="text-sm text-gray-600">
              Your enquiry has been received. Our team will call you back within 24 hours.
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
            <h2 className="text-[22px] font-extrabold text-navy">Get Your Free Display Layout</h2>
            <span className="text-sm text-gray-600">Takes 30 seconds. We call back within 24 hours.</span>

            {fields.map(([id, label, type]) => (
              <label key={id} htmlFor={id} className="flex flex-col gap-1.5 text-sm font-semibold">
                <span>
                  {label}
                  {REQUIRED.includes(id) && <span className="text-red-500"> *</span>}
                </span>
                <input
                  id={id}
                  name={id}
                  type={type}
                  value={formData[id]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete={id === "name" ? "name" : id === "phone" ? "tel" : undefined}
                  inputMode={id === "phone" ? "numeric" : id === "size" ? "numeric" : undefined}
                  maxLength={id === "phone" ? 10 : undefined}
                  aria-invalid={!!errors[id]}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                  className={`${inputClass} ${errors[id] ? "!border-red-500" : ""}`}
                />
                {errors[id] && (
                  <span id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
                    {errors[id]}
                  </span>
                )}
              </label>
            ))}

            <label htmlFor="shopType" className="flex flex-col gap-1.5 text-sm font-semibold">
              <span>
                Type of shop <span className="text-red-500">*</span>
              </span>
              <select
                id="shopType"
                name="shopType"
                value={formData.shopType}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!errors.shopType}
                aria-describedby={errors.shopType ? "shopType-error" : undefined}
                className={`${inputClass} bg-white ${errors.shopType ? "!border-red-500" : ""}`}
              >
                <option value="" disabled>Select type of shop</option>
                {shopTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.shopType && (
                <span id="shopType-error" role="alert" className="text-sm font-medium text-red-600">
                  {errors.shopType}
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
              {loading ? "Sending..." : <>Get My Free Layout &amp; Quote</>}
            </button>
            <span className="text-center text-[13px] text-gray-600">No advance for the site visit · We never share your number</span>
            <a href="https://wa.me/918587901795" className="text-center text-sm font-semibold underline">
              Prefer WhatsApp? Chat with us →
            </a>
          </form>
        )}
      </div>
    </section>
  );
}