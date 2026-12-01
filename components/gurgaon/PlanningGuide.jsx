const tips = [
  ["Mall fit-out approvals", "Malls usually ask for fixture drawings and a work permit before fitting starts. We prepare the drawings for approval and work within the mall's fit-out hours."],
  ["Stores in commercial towers", "For upper-floor and mall units, we measure the service lift and doorways first. Displays come in knock-down packs sized to fit."],
  ["Bright lighting and glass fronts", "Glossy finishes show glare and fingerprints under strong store lighting. Matte black, white or grey keeps premium stores looking clean."],
  ["Floors in new sectors", "New buildings often have slightly uneven floors. Our display racks have adjustable levelling feet, so every bay stands straight and shelves stay level."],
];

export default function PlanningGuide() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Planning guide</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Planning Display Racks for a Gurugram Store
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {tips.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 border-l-4 border-l-navy bg-white p-6">
              <h3 className="text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[15px] text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}