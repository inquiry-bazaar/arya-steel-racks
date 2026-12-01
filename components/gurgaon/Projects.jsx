const projects = [
  ["Mall store", "/products/slotted-channel-retail-display-rack.webp", "Mall store layout for 1,000 sq ft", "Wall channel systems and island tables · fitted over 3 nights"],
  ["Apparel boutique", "/products/garment-retail-display-rack-for-shop.webp", "Boutique layout for 450 sq ft", "Matte black wall channels, wood shelves · fitted in 2 days"],
  ["Supermarket", "/products/2.webp", "Supermarket layout for 1,500 sq ft", "Gondolas, wall racks and checkout counter · fitted in 3 days"],
];

export default function Projects() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Gurugram layouts</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Display Layouts for Gurugram Stores
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map(([tag, photo, title, meta]) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img src={photo} alt={`${tag} display racks`} loading="lazy" className="aspect-[4/3] w-full object-contain" />
              <div className="flex flex-col gap-1.5 p-5">
                <span className="w-fit rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700">{tag}</span>
                <h3 className="text-[17px] font-bold text-navy">{title}</h3>
                <span className="text-sm text-slate-600">{meta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}