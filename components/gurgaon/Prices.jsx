const budgets = [
  ["Boutique", "300–600 sq ft", "8–12 wall channel bays, 1–2 islands, counter", "₹80,000–₹1,20,000"],
  ["Mall / brand store", "800–1,500 sq ft", "Premium-finish wall systems, island tables, LED shelves", "₹2,00,000–₹4,50,000"],
  ["Brand display stands", "Batches of 50+", "Floor-standing or counter-top units in your brand colours", "₹8,500 per unit"],
  ["Large-format store", "1,500+ sq ft", "Full layout with wall bays, gondolas, islands and checkouts", "Quote after site visit"],
];

const rows = [
  ["Wall display rack", "7 ft × 3 ft, 5 shelves", "₹7,500"],
  ["Wall channel bay with hanging rail", "7 ft × 4 ft", "₹8,000"],
  ["Island display table", "4 ft × 3 ft, two tiers", "₹7,000"],
  ["Branded floor-standing unit", "5 ft × 2 ft, with header board", "₹8,500"],
  ["Wood-laminate shelf upgrade", "Per shelf", "₹650"],
  ["LED shelf light", "Per shelf, with wiring", "₹450"],
];

export default function Prices() {
  return (
    <section id="ggn-prices" className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Gurugram prices</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Retail Display Rack Price in Gurugram
          </h2>
          <p className="text-[17px] text-slate-600">
            Typical budgets for the stores and displays we make most in Gurugram, including GST, with
            delivery and installation included.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {budgets.map(([name, size, what, price]) => (
            <div key={name} className="flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="text-lg font-bold text-navy">{name}</span>
              <span className="text-sm font-semibold text-orange-700">{size}</span>
              <span className="flex-1 text-[14.5px] text-slate-600">{what}</span>
              <span className="mt-3 border-t border-slate-200 pt-3 text-xl font-extrabold text-navy">{price}</span>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-slate-100 text-navy">
                <th scope="col" className="px-5 py-3.5 font-bold">Item</th>
                <th scope="col" className="px-5 py-3.5 font-bold">Detail</th>
                <th scope="col" className="px-5 py-3.5 font-bold">Gurugram price from</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {rows.map(([item, detail, price]) => (
                <tr key={item} className="border-t border-slate-200">
                  <td className="px-5 py-3.5 font-semibold text-navy">{item}</td>
                  <td className="px-5 py-3.5">{detail}</td>
                  <td className="px-5 py-3.5 font-bold text-navy">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}