const promises = [
  ["Installation date in writing", "[If we're late, ₹X off for every day of delay.]"],
  ["Free re-arrangement visit", "We come back within [30] days to re-set shelves, rails and hooks once your stock is in."],
  ["[X-year] warranty", "On the steel structure and against peeling of the powder coat."],
  ["GST invoice", "On every order, so you can claim input tax credit where eligible."],
];

export default function DeliveryPromise() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-10 py-12 sm:py-[72px] lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="eyebrow">Our Delhi promise</span>
          <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">What You Get with Every Delhi Order</h2>
          <p className="mt-3 text-[17px] text-gray-600">Written into your order, so there are no surprises on fitting day.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {promises.map(([title, text]) => (
            <li key={title} className="flex flex-col gap-2 rounded-2xl border border-l-4 border-gray-200 border-l-brand p-5">
              <strong>{title}</strong>
              <span className="text-[14.5px] text-gray-600">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}