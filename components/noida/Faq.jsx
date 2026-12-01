const faqs = [
  ["What is the price of retail display racks in Noida?", "Our Garment Boutique Pack costs ₹92,000 fitted, and the Pharmacy & Medical Store Pack ₹52,000. Grocery wall racks (7 ft × 4 ft) start at ₹8,800."],
  ["Do you deliver to Greater Noida and Noida Extension?", "Yes. We deliver and fit across Noida, Greater Noida, Greater Noida West and the Expressway sectors at no extra charge."],
  ["Do you make display racks for garment and footwear shops?", "Yes. We make wall channel systems with hanging rails, round and two-way garment racks, slanted shoe shelves and centre display tables."],
  ["My shop isn't handed over yet. Can I order now?", "Yes. Order to lock the price and we'll hold the finished racks for up to 30 days, then fit them once you get possession."],
  ["Can I change what's in a package?", "Yes. Add or remove displays, change sizes, colours or shelf finishes, and we'll re-price it before you approve."],
  ["How long before opening should I order display racks?", "Ideally about 30 days ahead, before electrical work starts. Typical delivery is about 7–10 days."],
  ["What is your contact number in Noida?", "Call or WhatsApp +91 8587901795, Mon–Sat, 9:30 am – 7 pm."],
];

export default function Faqs() {
  return (
    <section id="noida-faqs" className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-[900px] px-5 py-12 sm:py-[72px]">
        <h2 className="mb-8 text-center text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Retail Display Racks in Noida: FAQs</h2>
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