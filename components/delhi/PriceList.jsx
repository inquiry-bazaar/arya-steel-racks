const rows = [
  ["Wall display rack, 5 shelves", "7 ft × 3 ft", "₹7,500"],
  ["Wall channel bay with hanging rail", "7 ft × 4 ft", "₹8,000"],
  ["Slatwall panel with hooks", "6 ft × 4 ft, 40 hooks", "₹6,000"],
  ["Double sided gondola", "5 ft × 3 ft", "₹11,500"],
  ["Round garment rack", "Adjustable height", "₹6,500"],
  ["Glass-top display counter", "4 ft", "₹9,500"],
  ["Grocery wall rack", "7 ft × 4 ft", "₹8,800"],
  ["Vegetable rack", "3-tier, 4 ft", "₹8,100"],
  ["Checkout counter with rack", "4 ft", "₹23,500"],
];

const shops = [
  ["Kirana / grocery store", "100–200 sq ft", "3–4 grocery wall racks + counter", "₹36,000–₹45,000 · fitted in 1 day"],
  ["Footwear store", "250–500 sq ft", "8–12 wall bays with shoe shelves + counter", "₹74,000–₹1,06,000 · fitted in 1–2 days"],
  ["Garment showroom", "400–1,000 sq ft", "10–18 wall channel bays + 2–4 garment racks + counter", "₹1,03,000–₹1,80,000 · fitted in 2–3 days"],
  ["Multi-floor showroom", "1,500+ sq ft", "Full layout with wall bays, islands and window displays", "Custom quote after site visit"],
];

export default function PriceList() {
  return (
    <section id="delhi-prices" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col items-start gap-4">
            <span className="eyebrow">Delhi price list</span>
            <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Rack Price in Delhi</h2>
            <p className="text-[17px] text-gray-600">
              Starting prices for standard displays, including GST. Delivery and installation anywhere in Delhi are
              included.
            </p>
            <a href="#delhi-quote" className="btn-orange">Get the Exact Price for My Shop</a>
          </div>
          <div className="min-w-0 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[480px] text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-brand text-navy">
                  <th scope="col" className="px-4 py-3">Display</th>
                  <th scope="col" className="px-4 py-3">Size / detail</th>
                  <th scope="col" className="px-4 py-3 text-right">Delhi price from</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {rows.map(([name, size, price]) => (
                  <tr key={name}>
                    <td className="px-4 py-3 font-semibold text-navy">{name}</td>
                    <td className="px-4 py-3">{size}</td>
                    <td className="px-4 py-3 text-right font-bold">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <h3 className="mt-9 text-2xl font-extrabold text-navy">What a Typical Delhi Shop Needs</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shops.map(([type, size, items, price]) => (
            <article key={type} className="flex flex-col items-start gap-2 rounded-2xl border border-gray-200 p-5">
              <span className="eyebrow">{type}</span>
              <span className="text-xl font-extrabold text-navy">{size}</span>
              <span className="text-[14.5px] text-gray-600">{items}</span>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}