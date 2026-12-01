const cities = [
  ["Delhi", "/retail-display-racks-delhi/"],
  ["Noida", "/retail-display-racks-noida/"],
  ["Faridabad", "/retail-display-racks-faridabad/"],
  ["Ghaziabad", "/retail-display-racks-ghaziabad/"],
];

export default function FinalCta() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-col gap-12 py-16 sm:py-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 rounded-2xl border border-slate-200 border-t-4 border-t-brand bg-white p-8 sm:p-10">
            <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
              Opening a Store or Rolling Out Brand Displays in Gurugram?
            </h2>
            <p className="text-[17px] text-slate-600">
              Book a free site visit in any sector. You'll get a display layout and a fixed quote within 24 hours, and
              pay nothing until you approve it.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#ggn-quote" className="inline-flex min-h-[50px] items-center rounded-lg bg-brand px-6 text-[15px] font-bold text-navy transition hover:bg-orange-600 hover:text-white">
                Book Free Site Visit
              </a>
              <a href="tel:+918587901795" className="inline-flex min-h-[50px] items-center rounded-lg border-2 border-navy px-6 text-[15px] font-bold text-navy transition hover:bg-navy hover:text-white">
                Call +91 8587901795
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <h3 className="text-xl font-bold text-navy">Arya Insulation Private Limited</h3>
            <dl className="grid gap-3 text-[15px] sm:grid-cols-[100px_1fr]">
              {[
                ["Address", "Ground Floor, Plot AT Kh No-13, 18/1 and 8 G, near Cocacola Factory, Najafgarh, South West Delhi-110043"],
                ["Phone", "+91 8587901795"],
                ["Email", "aryaindustry36@gmail.com"],
              ].map(([dt, dd]) => (
                <div key={dt} className="contents">
                  <dt className="font-semibold text-slate-500">{dt}</dt>
                  <dd className="text-slate-800">{dd}</dd>
                </div>
              ))}
            </dl>
            <iframe
              title="Map to Arya Insulation, Najafgarh"
              loading="lazy"
              src="https://www.google.com/maps?q=Arya+Industry+Near+Cocacola+Factory+Najafgarh+Delhi+110043&output=embed"
              className="min-h-[200px] w-full flex-1 rounded-xl border border-slate-200"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold text-navy">Retail Display Racks in Nearby Cities</h2>
          <div className="flex flex-wrap gap-3">
            {cities.map(([name, href]) => (
              <a key={name} href={href} className="rounded-full border border-slate-300 px-5 py-2 text-[15px] font-semibold text-navy transition hover:border-brand hover:text-orange-700">
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}