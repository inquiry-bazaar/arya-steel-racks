export default function OfferBanner() {
  return (
    <section className="border-b border-gray-200 bg-white py-5">
      <div className="section-pad">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-brand px-6 py-4">
          <p className="flex-[1_1_320px] text-lg font-extrabold text-navy">
            This month in Delhi: free price-tag strips and installation on display orders above ₹50,000
          </p>
          <a href="#delhi-quote" className="btn-orange">Claim This Offer</a>
        </div>
      </div>
    </section>
  );
}