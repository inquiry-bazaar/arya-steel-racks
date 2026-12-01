const tips = [
  ["Long, narrow market shops", "Many Delhi shops are deep but narrow. Tall wall displays on both sides, with one low island down the middle, keep the whole shop visible from the road."],
  ["Basement and first-floor showrooms", "Our display racks arrive as knock-down packs that pass through narrow stairs and doors, and are assembled inside your shop."],
  ["Festive and wedding season", "Delhi markets do much of their year's business between Dussehra and the wedding season. Order new displays about [6] weeks ahead so they're up before the rush."],
  ["Fitting around market hours", "Goods vehicles face entry-time limits in many parts of Delhi, so we schedule delivery and fitting around your market's timings, [section by section if the shop stays open]."],
];

export default function PlanningTips() {
  return (
    <section id="delhi-tips" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Planning guide</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Planning Display Racks for a Delhi Shop</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map(([title, text]) => (
            <article key={title} className="border-t-4 border-brand pt-4">
              <h3 className="text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[15px] text-gray-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}