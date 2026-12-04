import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MediaSlot from "./MediaSlot";
import { catalogue, categoryList } from "@/data/products";

export default function ProductCatalog() {
  return (
    <section id="catalogue" className="bg-white py-10">
      <div className="section-pad">
        <span className="eyebrow">
          <span className="h-[2px] w-5 bg-brand" /> Product Range
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-[34px]">
          Shop by <span className="text-brand">Category</span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
          {categoryList.map((c) => {
            const items = catalogue.filter((p) => p.category === c.name);

            return (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-slate-200 shadow-sm transition hover:shadow-xl max-sm:last:odd:col-span-2 max-sm:last:odd:aspect-[8/5] sm:rounded-2xl"
              >
                <MediaSlot loading="lazy"
                  src={c.image || items[0]?.image}
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-navy shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
                  {items.length} products
                </span>

                <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4">
                  <h3 className="break-words text-sm font-bold leading-snug text-white sm:text-base">
                    {c.name}
                  </h3>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white/90 sm:mt-2 sm:gap-1.5 sm:text-xs">
                    Explore<span className="max-[359px]:hidden"> category</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link href="/products" className="btn-orange !py-3">
            Browse all {catalogue.length} products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}