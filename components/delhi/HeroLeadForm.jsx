const points = [
  "Free site visit and display layout in Delhi",
  "Steel thickness written on the quote",
  "Fitted by our own team, not contractors",
  "[X-year] warranty and GST invoice",
];

const shopTypes = [
  "Garment / saree showroom", "Footwear store", "Mobile & electronics shop",
  "Cosmetics / gift shop", "Grocery / supermarket", "Other retail shop",
];

const fields = [
  ["name", "Name", "text"],
  ["phone", "Mobile / WhatsApp number", "tel"],
  ["area", "Market / area in Delhi", "text"],
  ["size", "Shop size (sq ft)", "text"],
];

export default function HeroLeadForm() {
  return (
    <section id="delhi-quote" className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-11 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full border border-navy px-4 py-1.5 text-[13px] font-semibold">Serving all of Delhi</span>
          <h1 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.1] tracking-tight text-navy">
            Retail Display Rack Manufacturer in Delhi
          </h1>
          <p className="text-[19px] text-gray-600">
            Get a free display layout for your Delhi shop within [24 hours], then retail display racks delivered and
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
            [4.X] from [X] Google reviews · [X]+ Delhi shops fitted
          </p>
        </div>

        <form className="flex flex-col gap-3.5 rounded-2xl border border-t-4 border-gray-200 border-t-brand bg-white p-6 shadow-xl">
          <h2 className="text-[22px] font-extrabold text-navy">Get Your Free Display Layout</h2>
          <span className="text-sm text-gray-600">Takes 30 seconds. We call back within [2 hours].</span>
          {fields.map(([id, label, type]) => (
            <label key={id} htmlFor={id} className="flex flex-col gap-1.5 text-sm font-semibold">
              {label}
              <input id={id} name={id} type={type} className="min-h-[46px] w-full rounded-lg border border-gray-300 px-3 font-normal focus:border-navy focus:outline-none" />
            </label>
          ))}
          <label htmlFor="shopType" className="flex flex-col gap-1.5 text-sm font-semibold">
            Type of shop
            <select id="shopType" name="shopType" className="min-h-[46px] w-full rounded-lg border border-gray-300 bg-white px-3 font-normal focus:border-navy focus:outline-none">
              {shopTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <button type="button" className="btn-orange justify-center">Get My Free Layout &amp; Quote</button>
          <span className="text-center text-[13px] text-gray-600">No advance for the site visit · We never share your number</span>
          <a href="https://wa.me/918587901795" className="text-center text-sm font-semibold underline">Prefer WhatsApp? Chat with us →</a>
        </form>
      </div>
    </section>
  );
}