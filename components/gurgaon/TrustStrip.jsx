const items = [
  ["2011", "Manufacturing since"],
  ["4.5/5", "Rating from 72 users"],
  ["7–10 days", "Typical delivery"],
  ["1-year", "Warranty on structure"],
];

export default function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <dl className="section-pad grid grid-cols-2 gap-6 py-6 lg:grid-cols-4">
        {items.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse border-l-4 border-brand pl-4">
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="text-2xl font-extrabold text-navy sm:text-[26px]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}