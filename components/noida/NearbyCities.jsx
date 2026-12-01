const cities = ["Delhi", "Ghaziabad", "Gurugram", "Faridabad"];

export default function NearbyCities() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12">
        <h2 className="text-[22px] font-extrabold text-navy">Retail Display Racks in Nearby Cities</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {cities.map((city) => (
            <a
              key={city}
              href={`/retail-display-racks-${city.toLowerCase()}/`}
              className="rounded-full border border-gray-300 px-5 py-2.5 text-[15px] font-semibold text-navy hover:border-brand"
            >
              {city}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}