const areas = [
  ["Sector 18 & Atta Market", "Showrooms, boutiques and mall-facing shops around Sector 18"],
  ["Central Noida", "Sectors 15–16, 27 and Brahmaputra Market in Sector 29"],
  ["Residential Sectors", "Sectors 50, 51, 61, 62, 71–78 and their society shops"],
  ["Noida Extension", "Greater Noida West, Gaur City and Techzone 4 societies"],
  ["Noida Expressway", "Sectors 93–150 along the Noida–Greater Noida Expressway"],
  ["Greater Noida", "Pari Chowk, Jagat Farm, Alpha, Beta, Gamma and Knowledge Park"],
];

export default function Areas() {
  return (
    <section id="noida-areas" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Areas we serve</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Racks in Noida, Greater Noida &amp; Noida Extension</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(([zone, text]) => (
            <article key={zone} className="rounded-2xl border border-l-4 border-gray-200 border-l-navy p-5">
              <h3 className="text-[17px] font-bold text-navy">{zone}</h3>
              <p className="mt-2 text-[14.5px] text-gray-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}