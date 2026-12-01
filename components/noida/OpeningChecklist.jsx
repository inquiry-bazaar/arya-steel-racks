const steps = [
  ["30 days before", "Site visit and layout", "Plan displays before electrical work, so sockets and spotlights fall where the displays need them."],
  ["25 days before", "Approve finishes and colours", "Confirm the package, rack colours, shelf finishes and add-ons. Production starts here."],
  ["[10] days before", "Delivery and fitting", "Our fitters install and level every display once painting and flooring are done."],
  ["7 days before", "Stock and visual merchandising", "Load stock, fix price tags and set up the window display, with a week in hand for changes."],
  ["Opening day", "Doors open on time", "Handover delayed? We store your finished racks for up to [X] days at no charge."],
];

export default function OpeningChecklist() {
  return (
    <section id="noida-checklist" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">Opening a new shop?</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Your 30-Day Display Rack Checklist for a New Noida Shop</h2>
        <p className="mt-3 text-[17px] text-gray-600">Most delays come from planning displays too late. Work backwards from your opening date like this.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([when, title, text], i) => (
            <li
              key={title}
              className={`flex flex-col gap-2 rounded-2xl border border-t-4 p-5 ${i === steps.length - 1 ? "border-brand" : "border-gray-200 border-t-navy"}`}
            >
              <span className="text-[15px] font-extrabold text-brand">{when}</span>
              <h3 className="text-[17px] font-bold text-navy">{title}</h3>
              <p className="text-[14.5px] text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
        <a href="#noida-quote" className="btn-orange mt-8">Plan Around My Opening Date</a>
      </div>
    </section>
  );
}