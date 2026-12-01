const projects = [
  ["Garment showroom", "Showroom layout for 600 sq ft", "10 wall channel bays, 2 garment racks · fitted in 2 days", "/products/garment-retail-display-rack-for-shop.webp"],
  ["Grocery store", "Kirana layout for 300 sq ft", "5 grocery wall racks, 1 gondola · fitted in 1 day", "/products/1.webp"],
  ["Footwear store", "Footwear layout for 400 sq ft", "10 wall bays with shoe shelves, 1 counter · fitted in 2 days", "/products/shoe-retail-display-rack-for-shop.webp"],
];

export default function Projects() {
  return (
    <section id="delhi-projects" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Delhi layouts</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Rack Layouts for Delhi Shops</h2>
        <p className="mt-3 text-[17px] text-gray-600">Typical setups, with what is supplied and how long fitting takes.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map(([type, name, detail, image]) => (
            <article key={type} className="rounded-2xl border border-gray-200">
              <img src={image} alt={`${type} display racks`} loading="lazy" className="aspect-[16/10] w-full rounded-t-2xl border-b border-gray-200 object-contain" />
              <div className="flex flex-col items-start gap-2 p-5">
                <span className="eyebrow">{type}</span>
                <h3 className="text-lg font-bold text-navy">{name}</h3>
                <span className="text-[14.5px] text-gray-600">{detail}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}