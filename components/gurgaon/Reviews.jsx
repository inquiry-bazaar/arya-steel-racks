const reviews = [
  ["Thank you Arya Display Rack, good behaviour and best material.", "Vineet Mishra · Supermarket Display Rack, New Delhi"],
  ["Rated 5 out of 5 for the Supermarket Display Rack.", "Sanjib Debbarma · Sonamura, Tripura"],
];

export default function Reviews() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-wrap items-start gap-10 py-16 sm:py-20">
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            What Our Customers Say
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-5xl font-extrabold text-brand">4.5/5</span>
            <span className="text-sm text-slate-600">From 72 users</span>
          </div>
          <a href="https://www.aryadisplayrack.com/" target="_blank" rel="noopener noreferrer" className="w-fit text-[15px] font-semibold text-navy hover:text-orange-700">
            Visit our company website →
          </a>
        </div>

        <div className="grid min-w-0 flex-[2_1_480px] gap-5 md:grid-cols-2">
          {reviews.map(([quote, who]) => (
            <figure key={who} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-brand" fill="currentColor" aria-hidden="true">
                <path d="M4 17h4l2-4V7H4v6h3zm10 0h4l2-4V7h-6v6h3z" />
              </svg>
              <blockquote className="flex-1 text-[16px] leading-relaxed text-slate-700">
                {quote}
              </blockquote>
              <figcaption className="text-sm font-semibold text-navy">{who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}