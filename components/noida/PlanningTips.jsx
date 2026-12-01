const tips = [
  ["Bare-shell shops", "Many new society and market shops are handed over as bare shells. Fix the display layout first, then place sockets, spotlights and the counter around it."],
  ["Keep the front open", "Shoppers decide from the doorway. We keep tall wall displays to the sides and back, and low islands near the entrance, so the whole shop is visible from outside."],
  ["Fresh walls in new buildings", "Our display racks are free-standing and need only light anti-tip brackets, so new plaster and tiles take minimal drilling."],
  ["Possession delays", "If your shop handover slips, order anyway to lock the price. We hold the finished racks and fit them once you get the keys."],
];

export default function PlanningTips() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Planning guide</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Planning Display Racks for a Noida Shop</h2>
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