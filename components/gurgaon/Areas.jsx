const areas = [
  ["DLF & MG Road", "DLF Phase 1–5, Galleria Market, MG Road malls, CyberHub, Sikanderpur"],
  ["Golf Course Road & Extension", "Sectors 42, 53–56, 58–65 and their high-street retail"],
  ["Sohna Road", "Sectors 47–49, 67–72, Badshahpur, Sohna"],
  ["Dwarka Expressway & New Gurgaon", "Sectors 82–95, 99–113 and new SCO markets"],
  ["Old Gurgaon", "Sadar Bazaar, Sector 14 market, Sectors 4–15, Palam Vihar"],
  ["Manesar & Udyog Vihar", "Brand offices, warehouses and factory outlets"],
];

export default function Areas() {
  return (
    <section id="ggn-areas" className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Areas we serve</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Retail Display Racks Across Gurugram's Sectors
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(([name, detail]) => (
            <div key={name} className="rounded-xl border border-slate-200 border-l-4 border-l-brand bg-white p-5">
              <h3 className="text-[17px] font-bold text-navy">{name}</h3>
              <span className="mt-1 block text-sm text-slate-600">{detail}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-slate-500">[Edit the sectors and markets to match the areas you actually serve.]</p>
      </div>
    </section>
  );
}