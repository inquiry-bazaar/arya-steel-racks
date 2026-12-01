export default function ContactCta() {
  return (
    <section id="delhi-contact" className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-10 py-12 sm:py-[72px] lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Opening or Upgrading a Shop in Delhi?</h2>
          <p className="text-[17px] text-gray-600">
            Book a free site visit today. You&apos;ll have a display layout and a fixed quote within [24 hours], and
            nothing to pay until you approve it.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#delhi-quote" className="btn-orange">Book Free Site Visit</a>
            <a href="tel:+918587901795" className="inline-flex items-center rounded-full border-2 border-navy px-7 py-3 text-[15px] font-semibold text-navy hover:border-brand hover:text-brand">
              Call +91 8587901795
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 rounded-2xl border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-navy">Arya Insulation Private Limited</h3>
          <address className="flex flex-col gap-3 break-words text-[15px] not-italic">
            <p><strong>Address:</strong> Ground Floor, Plot AT Kh No-13, 18/1 and 8 G, near Cocacola Factory, Najafgarh, South West Delhi-110043</p>
            <p><strong>Phone:</strong> <a href="tel:+918587901795" className="underline">+91 8587901795</a></p>
            <p><strong>Email:</strong> <a href="mailto:aryaindustry36@gmail.com" className="underline">aryaindustry36@gmail.com</a></p>
            <p><strong>Hours:</strong> Mon–Sat, 9:30 am – 7 pm</p>
          </address>
          <iframe
            title="Map to Arya Insulation, Najafgarh"
            loading="lazy"
            src="https://www.google.com/maps?q=Arya+Industry+Near+Cocacola+Factory+Najafgarh+Delhi+110043&output=embed"
            className="h-[200px] w-full rounded-xl border border-gray-300 grayscale"
          />
          <a href="https://www.google.com/maps/search/?api=1&query=Arya+Industry+Near+Cocacola+Factory+Najafgarh+Delhi+110043" className="underline">
            Open in Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}