const faqs = [
  ["What is the price of retail display racks in Gurugram?", "A boutique usually needs ₹[X]–₹[Y] of displays, and a single wall display rack starts at ₹[X]. Premium finishes and LED shelves add to the price. Use the estimator above for your store."],
  ["Can you make fixtures to our brand's drawings?", "Yes. Share your brand guidelines or fixture drawings and we'll make one sample for approval before the full order. If you don't have drawings, we can design the fixtures with you."],
  ["Do you make branded display stands in bulk?", "Yes. We make floor-standing, counter-top and end-cap display stands in batches of [50] units or more, usually within [X] days of sample approval."],
  ["Can you fit display racks at night in a mall?", "[Yes. We work within the mall's fit-out hours, including nights and early mornings, so neighbouring stores aren't disturbed.]"],
  ["Can I get black or wood-finish display racks?", "Yes. We powder coat in matte black, white, grey or any RAL shade, and can fit wood-laminate shelves and LED shelf lights."],
  ["Do you deliver to Manesar, Sohna and Dwarka Expressway?", "Yes, at the same delivery terms as central Gurugram [edit if different]."],
  ["What is your contact number in Gurugram?", "Call or WhatsApp +91 [number], [Mon–Sat, 9:30 am – 7 pm]."],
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