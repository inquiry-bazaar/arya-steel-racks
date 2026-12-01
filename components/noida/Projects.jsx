const projects = [
  ["Garment boutique", "Boutique layout for 300 sq ft", "Garment Boutique Pack · fitted in 2 days", "/products/garment-retail-display-rack-for-shop.webp"],
  ["Medical store", "Pharmacy layout for 200 sq ft", "Pharmacy & Medical Store Pack · fitted in 1 day", "/products/medical-store-retail-display-rack.webp"],
  ["Cosmetics store", "Cosmetics layout for 250 sq ft", "Cosmetics & Gift Pack · fitted in 1 day", "/products/cosmetic-retail-display-rack.webp"],
];

export default function Projects() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Noida layouts</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Display Layouts for Noida Shops</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map(([type, name, detail, image]) => (
            <article key={type} className="rounded-2xl border border-gray-200">
              <img src={image} alt={`${type} display racks`} loading="lazy" className="aspect-[16/10] w-full rounded-t-2xl border-b border-gray-200 object-contain" />
              <div className="flex flex-col items-start gap-2 p-5">
                <span className="eyebrow">{type}</span>
                <h3 className="text-[17px] font-bold text-navy">{name}</h3>
                <p className="text-[14.5px] text-gray-600">{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}