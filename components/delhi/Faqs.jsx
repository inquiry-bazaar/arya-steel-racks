const faqs = [
  ["What is the price of retail display racks in Delhi?", "Grocery wall racks (7 ft × 4 ft) start at ₹8,800, wall channel bays at ₹8000 and slatwall panels at ₹6000, including GST. Delivery and fitting in Delhi are [included / extra]. A small mobile shop usually needs ₹[X]–₹[Y] of displays in total."],
  ["How do I choose a retail display rack manufacturer in Delhi?", "Ask for the steel thickness in writing, the shelf load rating, the finish options and the warranty, and look at shops they have already fitted in Delhi. A maker with its own factory and fitters can also give you firm delivery dates."],
  ["Do you deliver to all areas of Delhi?", "Yes. We deliver and install in Central, South, West, North and East Delhi, usually in about 7–10 days."],
  ["Can you replace my old racks without closing the shop?", "[Yes. We can fit section by section, or early in the morning and after market hours, so you keep selling while the new displays go in.]"],
  ["Is the site visit really free? Do I pay any advance?", "Yes, the visit and layout are free anywhere in Delhi, with no obligation. If you order, we take 50% advance and the balance [on installation]."],
  ["Can I see the display racks before ordering?", "Yes. Visit our factory near Cocacola Factory, Najafgarh, or we can show you a shop we've fitted near you in Delhi."],
  ["How long does installation take?", "A [200] sq ft mobile or cosmetic shop usually takes [1] day, and a [1,000] sq ft garment showroom about [2–3] days."],
  ["Do you give a GST invoice?", "Yes, every order comes with a GST invoice. Our GSTIN is 07ECEPM6891P1ZN."],
  ["What is your contact number in Delhi?", "Call or WhatsApp +91 8587901795, Mon–Sat, 9:30 am – 7 pm."],
];

export default function Faqs() {
  return (
    <section id="delhi-faqs" className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-[900px] px-5 py-12 sm:py-[72px]">
        <h2 className="mb-8 text-center text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Racks in Delhi: FAQs</h2>
        {faqs.map(([question, answer], i) => (
          <details key={question} open={i === 0} className="group border-b border-gray-200 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg font-bold text-navy">{question}</h3>
              <span aria-hidden="true" className="text-2xl text-brand group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 text-gray-600">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}