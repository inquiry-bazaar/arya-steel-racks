const steps = [
  ["Day 1", "You call or WhatsApp", "Share your market, shop size and what you sell. We book a site visit."],
  ["Day [2]", "Free site visit", "We measure the shop, check doors and stairs, and note how your stock is displayed today."],
  ["Day [3]", "Layout and fixed quote", "A drawing of every display and aisle, with sizes, steel thickness, finishes and the final price."],
  ["In 7–10 days", "Delivered and fitted", "Our fitters install, level and set every shelf, rail and hook. You display stock the same day."],
];

export default function HowItWorks() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad py-12 sm:py-[72px]">
        <span className="eyebrow">How it works in Delhi</span>
        <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">From Enquiry to a New-Look Shop</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([day, title, text]) => (
            <li key={title} className="flex flex-col items-start gap-3 border-t-4 border-navy pt-4">
              <span className="rounded-full bg-brand px-3 py-1 text-[13px] font-extrabold text-white">{day}</span>
              <h3 className="text-lg font-bold text-navy">{title}</h3>
              <p className="text-[15px] text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}