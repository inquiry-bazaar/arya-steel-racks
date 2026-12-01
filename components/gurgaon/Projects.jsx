const projects = [
  ["Mall store", "Mall store photo", "[Brand], [Mall], Gurugram", "[X] sq ft · [what you supplied] · fitted over [X] nights"],
  ["Apparel boutique", "Boutique photo", "[Store name], Galleria Market, Gurugram", "[X] sq ft · matte black wall channels, wood shelves · fitted in [X] days"],
  ["Brand display stands", "Brand display photo", "[Brand], Gurugram head office", "[X] floor-standing units for [X] stores · delivered in [X] days"],
];

export default function Projects() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Gurugram projects</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Stores and Brands We've Fitted in Gurugram
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map(([tag, photo, title, meta]) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {/* Replace with <Image /> */}
              <div className="grid aspect-[4/3] place-items-center bg-slate-100 text-sm font-semibold text-slate-400">{photo}</div>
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