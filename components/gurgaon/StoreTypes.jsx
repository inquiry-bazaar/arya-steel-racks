const types = [
  {
    title: "Mall & Brand Stores",
    text: "Mall units need fixtures that match brand guidelines and pass the mall's fit-out approval. We build to your brand's drawings, or design the fixtures with you.",
    usually: "wall systems · island tables · window displays",
    icon: "M3 9l1.5-5h15L21 9M4 9v11h16V9M9 20v-6h6v6",
  },
  {
    title: "Apparel & Footwear Boutiques",
    text: "High-street boutiques want a clean, open look: wall channel systems with hanging rails, wood-finish shelves and slanted shoe displays.",
    usually: "[8–14] wall bays · [2] islands · cash counter",
    icon: "M3 12V3h9l9 9-9 9zM7.5 7.5h.01",
  },
  {
    title: "Electronics & Mobile Stores",
    text: "Accessories on slatwall hooks, phones on demo tables and high-value stock in lockable glass counters, all wired for charging points.",
    usually: "slatwall panels · demo tables · glass counters",
    icon: "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2",
  },
  {
    title: "Beauty, Wellness & Pharmacy",
    text: "Small, premium products sell best on lit glass shelves at eye level, with low gondolas for everyday items and a counter display for impulse buys.",
    usually: "lit wall units · low gondolas · counter display",
    icon: "M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z",
  },
];

export default function StoreTypes() {
  return (
    <section id="ggn-stores" className="bg-white">
      <div className="section-pad flex flex-col gap-8 py-16 sm:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Built for Gurugram stores</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Retail Display Racks for the Way Gurugram Shops
          </h2>
          <p className="text-[17px] text-slate-600">
            Gurugram's retail runs from mall brand stores to premium high streets and gated-society shops. Each needs a
            different display plan.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {types.map((t) => (
            <article key={t.title} className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-brand">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={t.icon} />
                </svg>
              </span>
              <h3 className="text-xl font-bold text-navy">{t.title}</h3>
              <p className="flex-1 text-[15px] text-slate-600">{t.text}</p>
              <span className="text-[13.5px] font-semibold text-navy">Usually: {t.usually}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}