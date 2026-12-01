export default function ContactCta() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad grid items-center gap-10 py-12 sm:py-[72px] lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight text-navy">Opening a Shop in Noida? Lock Your Display Rack Price Today</h2>
          <p className="text-[17px] text-gray-600">
            Book a free site visit, pick a package, and we&apos;ll have your retail display racks fitted before opening day.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#noida-quote" className="btn-orange">Get My Package Price</a>
            <a href="https://wa.me/918587901795?text=Please%20send%20me%20your%20Noida%20display%20rack%20packages" className="btn-navy">
              Get Packages on WhatsApp
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 rounded-2xl border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-navy">Arya Insulation Private Limited</h3>
          <address className="flex flex-col gap-3 break-words text-[15px] not-italic">
            <p><strong>Address:</strong> Ground Floor, Plot AT Kh No-13, 18/1 and 8 G, near Cocacola Factory, Najafgarh, South West Delhi-110043</p>
            <p><strong>Phone:</strong> <a href="tel:+918587901795" className="underline">+91 8587901795</a></p>
            <p><strong>Email:</strong> <a href="mailto:aryaindustry36@gmail.com" className="underline">aryaindustry36@gmail.com</a></p>
          </address>
          <iframe
            title="Map to Arya Insulation, Najafgarh"
            loading="lazy"
            src="https://www.google.com/maps?q=Arya+Industry+Near+Cocacola+Factory+Najafgarh+Delhi+110043&output=embed"
            className="h-[200px] w-full rounded-xl border border-gray-300 grayscale"
          />
        </div>
      </div>
    </section>
  );
}