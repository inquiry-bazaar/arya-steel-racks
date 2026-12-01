const projects = [
  ["Garment showroom", "[Store name], Karol Bagh, Delhi", "[X] sq ft · [X] wall channel bays, [X] garment racks · fitted in [X] days"],
  ["Mobile shop", "[Store name], [Market], Delhi", "[X] sq ft · [what you supplied] · fitted in [X] day"],
  ["Footwear store", "[Store name], [Locality], Delhi", "[X] sq ft · [what you supplied] · fitted in [X] days"],
];

export default function Projects() {
  return (
    <section id="delhi-projects" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Delhi projects</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Recent Retail Display Rack Projects in Delhi</h2>
        <p className="mt-3 text-[17px] text-gray-600">Shops we&apos;ve fitted across Delhi, with what we supplied and how long it took.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map(([type, name, detail]) => (
            <article key={type} className="rounded-2xl border border-gray-200">
              <div className="flex aspect-[16/10] items-center justify-center border-b border-dashed border-gray-400 text-sm text-gray-600">
                Before / after photo
              </div>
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