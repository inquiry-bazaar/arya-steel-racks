const stats = [
  ["[X]+", "Noida shops fitted"],
  ["[X]", "New shops opened on time"],
  ["₹[X]", "Display packages starting from"],
  ["[X]-year", "Warranty on structure"],
];

export default function TrustStats() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="border-l-4 border-brand pl-4">
            <p className="text-[26px] font-extrabold text-navy">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}