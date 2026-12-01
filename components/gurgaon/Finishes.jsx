const swatches = [
  { name: "Matte black", cls: "bg-slate-800" },
  { name: "Signal white", cls: "bg-white border-b border-slate-200" },
  { name: "Light grey", cls: "bg-slate-300" },
  {
    name: "Wood-laminate shelves",
    cls: "bg-[repeating-linear-gradient(90deg,#fdba74_0,#fdba74_14px,#fb923c_14px,#fb923c_22px)]",
  },
  { name: "LED shelf lights", cls: "bg-navy", led: true },
  { name: "Branded header boards", cls: "bg-brand", brand: true },
];

export default function Finishes() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="section-pad flex flex-wrap items-center gap-10 py-16 sm:py-20">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
          <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-orange-700">Finishes</span>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Premium Display Finishes for Gurugram Stores
          </h2>
          <p className="text-[17px] text-slate-600">
            Same strong MS steel, finished to match your store's interiors. Matte shades also hide fingerprints and
            glare under bright shop lighting.
          </p>
          <a
            href="https://wa.me/918587901795?text=Please%20share%20display%20finish%20options%20for%20my%20Gurugram%20store"
            className="mt-1 inline-flex min-h-[48px] w-fit items-center rounded-lg bg-navy px-5 text-[15px] font-bold text-white transition hover:bg-brand hover:text-navy"
          >
            See Finish Samples on WhatsApp
          </a>
        </div>

        <div className="grid min-w-0 flex-[1.3_1_460px] grid-cols-2 gap-3.5 sm:grid-cols-3">
          {swatches.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className={`flex h-[70px] items-center justify-center ${s.cls} ${s.led ? "items-end px-2.5 pb-3.5" : ""}`}>
                {s.led && <span className="block h-1.5 w-full rounded bg-orange-100 shadow-[0_0_12px_#fed7aa]" />}
                {s.brand && <span className="text-[13px] font-extrabold tracking-widest text-navy">YOUR BRAND</span>}
              </div>
              <div className="px-3.5 py-3">
                <span className="text-[15px] font-bold text-navy">{s.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}