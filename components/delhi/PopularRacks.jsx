const racks = [
  {
    name: "Wall Channel Display Systems",
    text: "Slotted wall uprights that take shelves, hanging rails and shoe brackets. The first choice for garment and footwear showrooms.",
    price: "From ₹[X] per bay",
    slug: "single-sided-wall-retail-display-rack",
    art: "M30 10h100v90H30zM80 10v90M30 30h50M80 40h50M80 70h50M40 30v35M52 30v30M64 30v35",
  },
  {
    name: "Slatwall & Pegboard Panels",
    text: "Hundreds of small items on hooks, the standard for mobile and electronics shops in Gaffar Market and Nehru Place.",
    price: "From ₹[X] per panel",
    slug: "wall-panel-and-promotional-retail-display-racks",
    art: "M30 10h100v90H30zM30 25h100M30 55h100M30 80h100M45 25v15M70 25v15M95 25v15M45 55v13M70 55v13M95 55v13",
  },
  {
    name: "Gondola Display Racks",
    text: "Low [4–5 ft] double sided centre units for supermarkets, pharmacies, stationery and gift shops.",
    price: "From ₹11,500",
    slug: "double-sided-gondola-retail-display-rack",
    art: "M30 10h100v14H30zM34 24v76M126 24v76M34 45h92M34 68h92M30 100h100",
  },
  {
    name: "Garment Display Racks",
    text: "Round, two-way and four-way garment racks with adjustable arms, on wheels or fixed feet.",
    price: "From ₹6,500",
    slug: "garment-retail-display-racks",
    art: "M30 18h100M40 18v80M120 18v80M28 98h24M108 98h24M58 18v45M74 18v55M90 18v40M106 18v50",
  },
];

export default function PopularRacks() {
  return (
    <section id="delhi-racks" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Most ordered in Delhi</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Racks Delhi Shops Buy Most</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {racks.map((rack) => (
            <article key={rack.name} className="flex flex-col rounded-2xl border border-gray-200">
              <div className="flex h-36 items-center justify-center border-b border-gray-200">
                <svg viewBox="0 0 160 110" className="h-28 w-40 fill-none stroke-navy stroke-[3]" aria-hidden="true">
                  <path d={rack.art} />
                </svg>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="text-lg font-bold text-navy">{rack.name}</h3>
                <p className="flex-1 text-[14.5px] text-gray-600">{rack.text}</p>
                <div className="flex items-center justify-between gap-2 border-t border-gray-200 pt-3 font-bold">
                  <span>{rack.price}</span>
                  <a href={`https://arya-steel-racks.vercel.app/${rack.slug}`} className="text-sm text-brand">Details →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 p-5">
          <strong>Want every display size and price in one place?</strong>
          <a href="https://wa.me/918587901795?text=Please%20send%20me%20the%20Delhi%20retail%20display%20rack%20price%20list" className="btn-navy">
            Send Me the Price List on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}