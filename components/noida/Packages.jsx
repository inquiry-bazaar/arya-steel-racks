const packages = [
  {
    name: "Garment Boutique Pack",
    price: "₹92,000",
    size: "For 200–400 sq ft apparel shops",
    items: ["6 wall channel bays with hanging rails and shelves", "2 round garment racks", "1 centre display table", "1 billing counter with display front", "Delivery and fitting"],
    popular: true,
  },
  {
    name: "Pharmacy & Medical Store Pack",
    price: "₹52,000",
    size: "For 150–300 sq ft medical stores",
    items: ["4 pharmacy wall racks", "1 pharmacy gondola rack", "1 medical counter", "Price label strips", "Delivery and fitting"],
  },
  {
    name: "Cosmetics & Gift Pack",
    price: "₹54,000",
    size: "For 150–300 sq ft beauty and gift shops",
    items: ["4 wall display units with glass shelves", "1 island display unit", "1 counter with front display", "LED shelf lights, optional", "Delivery and fitting"],
  },
  {
    name: "Grocery & Kirana Pack",
    price: "₹68,000",
    size: "For 200–400 sq ft society stores",
    items: ["6 wall display racks, 6 ft", "1 double sided gondola", "1 chips stand", "Price strips on every shelf", "Delivery and fitting"],
  },
];

export default function Packages() {
  return (
    <section id="noida-packages" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Noida display packages</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Rack Packages for Noida Shops</h2>
        <p className="mt-3 max-w-3xl text-[17px] text-gray-600">
          Pick the package closest to your shop. We adjust it to your exact size at the free site visit, and the price
          stays fixed once you approve.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pack) => (
            <article
              key={pack.name}
              className={`relative flex flex-col gap-3 rounded-2xl border-2 p-6 ${pack.popular ? "border-brand" : "border-gray-200"}`}
            >
              {pack.popular && (
                <span className="absolute -top-3 left-5 rounded-full bg-brand px-3 py-0.5 text-xs font-extrabold text-white">Most chosen</span>
              )}
              <h3 className="text-xl font-extrabold text-navy">{pack.name}</h3>
              <p className="text-sm text-gray-600">{pack.size}</p>
              <p className="text-[28px] font-extrabold text-navy">{pack.price}</p>
              <ul className="flex-1 list-disc space-y-1 pl-5 text-[14.5px] text-gray-600 marker:text-brand">
                {pack.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a href="#noida-quote" className={`${pack.popular ? "btn-orange" : "btn-navy"} justify-center`}>Choose This Package</a>
            </article>
          ))}
        </div>
        {/* <p className="mt-5 text-[13.5px] text-gray-600">Prices include GST. Add or remove items from any package.</p> */}
      </div>
    </section>
  );
}