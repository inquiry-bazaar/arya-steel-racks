const areas = [
  ["Central & Old Delhi", "Karol Bagh, Gaffar Market, Chandni Chowk, Connaught Place, Paharganj"],
  ["South & South-East Delhi", "Lajpat Nagar, Sarojini Nagar, South Extension, Nehru Place, Saket, Kalkaji"],
  ["West & South-West Delhi", "Rajouri Garden, Tilak Nagar, Janakpuri, Punjabi Bagh, Dwarka"],
  ["North & North-West Delhi", "Kamla Nagar, Model Town, Rohini, Pitampura, Shalimar Bagh"],
  ["East Delhi & Shahdara", "Laxmi Nagar, Gandhi Nagar, Preet Vihar, Mayur Vihar, Krishna Nagar"],
];

export default function Areas() {
  return (
    <section id="delhi-areas" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Areas we serve</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Racks Delivered Across Delhi</h2>
        <p className="mt-3 max-w-3xl text-[17px] text-gray-600">
          Our fitters cover every zone and market of Delhi. Delivery times are counted from the day you approve the layout.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {areas.map(([zone, markets]) => (
            <article key={zone} className="flex flex-col gap-3 rounded-2xl border border-t-4 border-gray-200 border-t-navy p-5">
              <h3 className="text-lg font-bold text-navy">{zone}</h3>
              <p className="text-[14.5px] text-gray-600">{markets}</p>
              <strong className="mt-auto text-[13.5px] text-brand">Delivery: 7–10 days</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}