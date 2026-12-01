const points = [
  "Ready display packages at one fixed price",
  "Fitted before your opening date",
  "Free site visit across Noida & Greater Noida",
  "[X-year] warranty and GST invoice",
];

const shopTypes = [
  "Garment / boutique", "Mobile & electronics shop", "Cosmetics & gift shop",
  "Footwear store", "Pharmacy", "Grocery / kirana store", "Other retail shop",
];

const fields = [
  ["n-name", "Name", "text"],
  ["n-phone", "Mobile / WhatsApp number", "tel"],
  ["n-sector", "Sector / market", "text"],
  ["n-date", "Planned opening", "date"],
];

export default function Hero() {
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
            Fixed-price retail display rack packages for garment, mobile, cosmetic and grocery shops, fitted before
            your opening day.
          </p>
          <p className="text-[14.5px] text-gray-600">
            New shops open every month in Sector 18, Noida Extension&apos;s societies and the markets along the
            Noida–Greater Noida Expressway. Arya Insulation designs, makes and fits retail display racks that show your
            products well and are ready on time, with a free site visit and a fixed quote within [24 hours].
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
            [4.X] from [X] Google reviews · [X]+ Noida shops fitted
          </p>
        </div>

        <form className="flex flex-col gap-3.5 rounded-2xl border border-t-4 border-gray-200 border-t-brand bg-white p-6 shadow-xl">
          <h2 className="text-[22px] font-extrabold text-navy">Get a Display Package for My Shop</h2>
          <span className="text-sm text-gray-600">Tell us your opening date and we&apos;ll plan backwards from it.</span>
          {fields.map(([id, label, type]) => (
            <label key={id} htmlFor={id} className="flex flex-col gap-1.5 text-sm font-semibold">
              {label}
              <input id={id} name={id} type={type} className="min-h-[46px] w-full rounded-lg border border-gray-300 px-3 font-normal focus:border-navy focus:outline-none" />
            </label>
          ))}
          <label htmlFor="n-type" className="flex flex-col gap-1.5 text-sm font-semibold">
            Type of shop
            <select id="n-type" name="n-type" className="min-h-[46px] w-full rounded-lg border border-gray-300 bg-white px-3 font-normal focus:border-navy focus:outline-none">
              {shopTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <button type="button" className="btn-orange justify-center">Get My Package Price</button>
          <span className="text-center text-[13px] text-gray-600">Free site visit · No obligation to order</span>
          <a href="https://wa.me/918587901795" className="text-center text-sm font-semibold underline">Prefer WhatsApp? Chat with us →</a>
        </form>
      </div>
    </section>
  );
}