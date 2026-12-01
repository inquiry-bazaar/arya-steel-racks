"use client";

import { useState } from "react";

const points = [
  "Free site visit and store layout",
  "Matte black, white or wood-finish displays",
  "[Night or early-morning] fitting for mall stores",
  "[X-year] warranty and GST invoice",
];

const field =
  "min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-navy/10";

export default function Hero() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      // TODO: replace with your own endpoint
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), city: "Gurugram" }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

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
            stores. Book a free site visit and get a layout with a fixed quote within [24 hours].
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

          <span className="text-sm text-slate-500">[4.X★] from [X] Google reviews · [X]+ Gurugram stores fitted</span>
        </div>

        {/* Right: quote form */}
        <div className="min-w-0 flex-[1_1_380px]">
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_40px_rgba(15,37,87,0.10)] sm:p-7"
          >
            <div>
              <h2 className="text-[22px] font-extrabold text-navy">Plan My Gurugram Store</h2>
              <p className="mt-1 text-sm text-slate-600">Free layout and fixed quote. We call back within [2 hours].</p>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
              Mobile / WhatsApp number
              <input name="phone" type="tel" inputMode="tel" required autoComplete="tel" className={field} />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                Sector / mall
                <input name="sector" className={field} />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
                Store size (sq ft)
                <input name="size" inputMode="numeric" className={field} />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-800">
              What do you need?
              <select name="type" className={field}>
                <option>Mall or brand store fit-out</option>
                <option>Apparel / footwear boutique</option>
                <option>Electronics &amp; mobile store</option>
                <option>Beauty, wellness or pharmacy store</option>
                <option>Society convenience store</option>
                <option>Branded display stands in bulk</option>
              </select>
            </label>

            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-[54px] rounded-lg bg-brand text-[17px] font-extrabold text-navy transition hover:bg-orange-600 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Get My Free Layout & Quote"}
            </button>

            <p role="status" className="text-center text-sm">
              {status === "done" && <span className="text-navy">Thanks. We will call you shortly.</span>}
              {status === "error" && <span className="text-orange-700">Could not send. Please call us or use WhatsApp.</span>}
              {status === "idle" && <span className="text-slate-500">No charge for the site visit · We never share your number</span>}
            </p>

            <a href="https://wa.me/91XXXXXXXXXX" className="text-center text-[14.5px] font-semibold text-navy hover:text-orange-700">
              Prefer WhatsApp? Chat with us →
            </a>
          </form>
        </div>
      </div>
    </section>
  );
}