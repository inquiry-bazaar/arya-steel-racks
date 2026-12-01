const projects = [
  ["Garment boutique", "[Store name], Sector 18, Noida", "Boutique pack · opened [X] days after order"],
  ["Mobile shop", "[Store name], [Society], Noida Extension", "Mobile & Electronics pack · fitted in [X] day"],
  ["Cosmetics store", "[Store name], [Area], Greater Noida", "[X] sq ft · [what you supplied] · fitted in [X] days"],
];

export default function Projects() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Noida projects</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Shops We&apos;ve Fitted in Noida</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map(([type, name, detail]) => (
            <article key={type} className="rounded-2xl border border-gray-200">
              <div className="flex aspect-[16/10] items-center justify-center border-b border-dashed border-gray-400 text-sm text-gray-600">
                Shop photo
              </div>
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