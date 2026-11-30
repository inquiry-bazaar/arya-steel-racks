"use client";

import { useState } from "react";
import {
  MapPin,
  Truck,
  ShieldCheck,
  Settings,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { catalogue, categoryList } from "@/data/products";

// Names, images and links come from data/products, so they stay in step with the site.
const rackPrices = [
  { title: "Single Sided Wall Retail Display Rack", size: "6 ft x 3 ft", price: "₹7,500" },
  { title: "Grocery Wall Retail Display Rack", size: "7 ft x 4 ft", price: "₹9,800" },
  { title: "Double Sided Gondola Retail Display Rack", size: "5 ft x 3 ft", price: "₹11,500" },
  { title: "Vegetable Retail Display Rack", size: "3-tier, 4 ft", price: "₹8,900" },
  { title: "Heavy Duty Retail Display Rack", size: "7 ft x 4 ft", price: "₹13,800" },
  { title: "Checkout Counter with Retail Display Rack", size: "4 ft", price: "₹18,500" },
].map((row) => {
  const product = catalogue.find((p) => p.title === row.title);
  return { ...row, name: row.title, image: product?.image, slug: product?.slug };
});

// Starting prices by category. Categories without one show "Get Quote".
const startingPrices = {
  "Supermarket Retail Display Racks": "₹7,500+",
  "Fruit & Vegetable Retail Display Racks": "₹8,900+",
  "Garment Retail Display Racks": "₹6,500+",
};

const categories = categoryList.map((category) => ({
  ...category,
  price: startingPrices[category.name],
}));

// How many cards show at each screen width: 1, 2, 3, then 5.
const cardVisibility = ["flex", "hidden sm:flex", "hidden md:flex", "hidden xl:flex", "hidden xl:flex"];

export default function DelhiRackPriceSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % categories.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + categories.length) % categories.length
    );
  };

  const visibleCategories = [
    ...categories.slice(activeIndex),
    ...categories.slice(0, activeIndex),
  ].slice(0, cardVisibility.length);

  return (
    <section className="relative isolate min-h-[860px] w-full overflow-hidden bg-[#f7faff] font-sans">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/price_banner.png')",
        }}
      />

      {/* SOFT OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/20 via-transparent to-transparent" />

      {/* HERO CONTENT */}
      <div className="relative mx-auto min-h-[860px] max-w-[1800px] px-6 pb-[340px] pt-12 sm:px-10 lg:px-20">

        {/* LEFT CONTENT */}
        <div className="relative z-10 w-full max-w-[470px]">

          {/* LOCATION BADGE */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-[#e8efff]/95 px-4 py-2 shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white">
              <MapPin size={17} fill="currentColor" />
            </span>
            <span className="text-sm font-extrabold tracking-wide text-[#12376b]">
              DELHI PRICE LIST
            </span>
          </div>

          {/* HEADING */}
          <h1 className="text-[48px] font-extrabold leading-[1.02] tracking-[-2px] text-[#102f5d] sm:text-[60px] lg:text-[68px]">
            Supermarket
            <br />
            Rack Price
            <br />
            <span className="relative inline-block italic text-[#ff9f19]">
              in Delhi
              <span className="absolute -bottom-2 left-0 h-[4px] w-full -rotate-2 rounded-full bg-[#ff9f19]" />
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-[340px] text-[18px] font-medium leading-relaxed text-[#52617e]">
            Premium quality display racks for every retail space.
          </p>

          {/* BENEFITS */}
          <div className="mt-7 flex flex-wrap items-center gap-y-4 text-[#143567]">

            <div className="flex items-center gap-2.5 border-r border-[#cbd7eb] pr-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5edff]">
                <Truck size={27} strokeWidth={1.8} />
              </div>
              <span className="text-[13px] leading-tight">
                <strong className="block">Fast</strong>
                Delivery
              </span>
            </div>

            <div className="flex items-center gap-2.5 border-r border-[#cbd7eb] px-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5edff]">
                <ShieldCheck size={28} strokeWidth={1.8} />
              </div>
              <span className="text-[13px] leading-tight">
                <strong className="block">Professional</strong>
                Installation
              </span>
            </div>

            <div className="flex items-center gap-2.5 pl-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5edff]">
                <Settings size={28} strokeWidth={1.8} />
              </div>
              <span className="text-[13px] leading-tight">
                <strong className="block">GST</strong>
                Included
              </span>
            </div>
          </div>

          {/* CTA BUTTON */}
          <a
            href="/contact"
            className="group mt-8 inline-flex items-center gap-5 rounded-full bg-[#103366] py-1.5 pl-7 pr-2 text-[16px] font-bold text-white shadow-[0_10px_25px_rgba(17,48,96,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#174784]"
          >
            Get Exact Price for My Shop
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#12376b] transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight size={23} />
            </span>
          </a>
        </div>

        {/* RIGHT PRICE LIST PANEL */}
        <div className="absolute right-[4%] top-[7%] z-20 hidden w-[39%] overflow-hidden rounded-[30px] bg-white/95 shadow-[0_20px_55px_rgba(20,45,85,0.22)] backdrop-blur-md lg:block">

          {/* PANEL HEADER */}
          <div className="relative flex min-h-[88px] items-center justify-between bg-gradient-to-r from-[#103568] to-[#092653] px-8 py-4">
            <div>
              <h2 className="text-[27px] font-extrabold tracking-tight text-white">
                Our Rack Price List
              </h2>
              <div className="mt-2 h-[5px] w-14 rounded-full bg-[#ff9419]" />
            </div>

            <span className="rotate-[-9deg] text-right font-serif text-[22px] italic leading-tight text-[#ffca76]">
              Best Prices
              <br />
              in Delhi
            </span>
          </div>

          {/* PRICE ROWS */}
          <div className="px-6 py-3">
            {rackPrices.map((item, index) => (
              <Link
                key={item.name}
                href={`/${item.slug}`}
                className="grid min-h-[68px] grid-cols-[58px_1fr_76px_96px] items-center gap-2 border-b border-[#e9edf4] py-1 last:border-0 xl:grid-cols-[68px_1fr_105px_112px]"
              >
                <div className="flex h-[52px] w-[58px] items-center justify-center rounded-full bg-[#fff6ed]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-11 w-12 object-contain"
                  />
                </div>

                <span className="text-[14px] font-bold leading-snug tracking-tight text-[#102e5c] xl:text-[15px]">
                  {item.name}
                </span>

                <span className="text-center text-[15px] font-medium text-[#52617e]">
                  {item.size}
                </span>

                <span className="rounded-full bg-[#ffe3c8] px-3 py-2 text-center text-[18px] font-extrabold text-[#d34400]">
                  {item.price}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* MOBILE PRICE LIST */}
        <div className="mt-10 rounded-3xl bg-white/95 p-5 shadow-xl backdrop-blur-md lg:hidden">
          <h2 className="mb-4 text-xl font-extrabold text-[#103568]">
            Our Rack Price List
          </h2>

          {rackPrices.slice(0, 4).map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 border-b border-gray-100 py-3 last:border-0"
            >
              <span className="text-sm font-semibold text-[#123567]">
                {item.name}
              </span>
              <span className="whitespace-nowrap rounded-full bg-orange-100 px-3 py-2 text-sm font-extrabold text-orange-700">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM CATEGORY SHOWCASE */}
      <div className="absolute bottom-12 left-[1.7%] right-[1.7%] z-30">

        <div className="relative flex min-h-[225px] items-center gap-5 rounded-[52px] border border-white/80 bg-white/95 px-7 py-3 shadow-[0_15px_45px_rgba(31,66,125,0.12)] backdrop-blur-xl md:px-10">

          {/* LEFT INTRO */}
          <div className="relative hidden w-[27%] shrink-0 lg:block">
            <div className="flex items-center gap-3">
              <span className="text-[15px] font-extrabold tracking-[2px] text-[#ff7413]">
                SHOP SMARTER
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-orange-300 to-transparent" />
            </div>

            <h2 className="mt-3 text-[35px] font-extrabold leading-[1.15] tracking-tight text-[#103366]">
              What a Typical
              <br />
              <span className="text-[#ff8b16]">Delhi</span> Store Needs
            </h2>

            {/* Decorative skyline */}
            <div className="pointer-events-none absolute -bottom-9 left-5 flex items-end gap-1 opacity-[0.12]">
              <span className="text-6xl">🏛</span>
              <span className="text-5xl">🏙</span>
              <span className="text-6xl">🏛</span>
            </div>
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            onClick={prevSlide}
            aria-label="Previous categories"
            className="absolute left-[25%] z-20 hidden h-12 w-12 items-center justify-center rounded-full bg-white text-[#103366] shadow-lg transition-all hover:scale-110 hover:bg-[#103366] hover:text-white lg:flex"
          >
            <ArrowLeft size={24} />
          </button>

          {/* CATEGORY CARDS */}
          <div className="flex min-w-0 flex-1 gap-3 overflow-hidden">
            {visibleCategories.map((item, index) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className={`${cardVisibility[index]} group min-w-0 flex-1 flex-col items-center justify-center rounded-[28px] bg-gradient-to-b from-white to-[#fbfcff] px-2 py-3 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(25,55,100,0.12)]`}
              >
                {/* PRODUCT IMAGE */}
                <div className="relative flex h-[125px] w-full items-center justify-center">
                  <div className="absolute h-[90px] w-[120px] rounded-[40%] bg-[#ffe7d0] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />

                  <img
                    src={item.image}
                    alt={item.name}
                    className="relative z-10 h-[112px] w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* CATEGORY NAME */}
                <h3 className="mt-1 min-h-[3.75em] text-center text-[14px] font-extrabold leading-tight tracking-tight text-[#102e5d] sm:text-[15px]">
                  {item.name}
                </h3>

                {/* STARTING PRICE */}
                <p className="mt-1 text-[19px] font-extrabold text-[#ff690b]">
                  {item.price ?? "Get Quote"}
                </p>
              </Link>
            ))}
          </div>

          {/* NEXT BUTTON */}
          <button
            onClick={nextSlide}
            aria-label="Next categories"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff7a0b] text-white shadow-lg transition-all hover:scale-110 hover:bg-[#ed5e00]"
          >
            <ArrowRight size={25} />
          </button>
        </div>
      </div>
    </section>
  );
}