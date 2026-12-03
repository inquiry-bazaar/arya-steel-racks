const points = [
  "Floor-standing units (FSUs), counter-top and end-cap displays",
  "Powder coated in your brand colours, with printed header boards",
  "One approved sample first, then batches of 50–500 units",
  "Flat-packed and labelled for dispatch to your distributors across North India",
];

export default function BrandStands() {
  return (
    <section id="ggn-brand" className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-wrap items-center gap-10 py-16 sm:py-20 lg:gap-14">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">For brand teams</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Branded Display Stands for Gurugram's Brand Teams
          </h2>
          <p className="text-[17px] text-slate-600">
            Many consumer brands run their trade marketing out of Gurugram. We make floor-standing units, counter-top
            displays and end-cap stands in your brand colours, starting with one sample for approval.
          </p>
          <ul className="flex flex-col gap-3 text-[15.5px] text-slate-700">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <a
            href="#ggn-quote"
            className="mt-2 inline-flex min-h-[48px] w-fit items-center rounded-lg bg-brand px-6 text-[15px] font-bold text-navy transition hover:bg-orange-600 hover:text-white"
          >
            Get a Sample Made
          </a>
        </div>

        {/* Illustration built with Tailwind shapes; swap for a real photo later */}
        <figure
          role="img"
          aria-label="Sketch of a branded floor-standing display unit with a header board, beside a counter-top display on a shop counter"
          className="min-w-0 flex-[1_1_380px]"
        >
          <div className="flex items-end justify-center gap-10 rounded-2xl border border-slate-200 bg-white px-6 pb-8 pt-10 sm:gap-16">
            {/* floor-standing unit */}
            <div className="flex w-36 flex-col items-center">
              <div className="grid h-12 w-full place-items-center rounded-t-lg bg-brand text-xs font-extrabold tracking-widest text-navy">Arya Insulation</div>
              <div className="w-full space-y-4 border-x-4 border-navy px-2 pb-4 pt-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-1.5 rounded bg-slate-300" />
                ))}
              </div>
              <div className="h-2 w-full rounded-b bg-navy" />
            </div>
            {/* counter + counter-top unit */}
            <div className="flex w-32 flex-col items-center">
              <div className="w-20 rounded-t-md border-x-4 border-t-4 border-brand px-1.5 py-3">
                <div className="mb-2 h-1.5 rounded bg-slate-300" />
                <div className="h-1.5 rounded bg-slate-300" />
              </div>
              <div className="h-4 w-full rounded bg-slate-300" />
              <div className="h-20 w-[88%] bg-slate-100" />
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-slate-500">
            Illustration of brand displays: a floor-standing unit with header board and a counter-top unit
          </figcaption>
        </figure>
      </div>
    </section>
  );
}