
"use client";

import React from "react";
import {
  Package,
  SlidersHorizontal,
  PaintRoller,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";

const complaints = [
  {
    icon: Package,
    problem: "Products get lost on crowded shelves",
    solution:
      "A layout planned from the doorway, with best sellers at eye level and shelves set to each product's height.",
  },
  {
    icon: SlidersHorizontal,
    problem: "Can't change the display when stock or season changes",
    solution:
      "Slotted wall channels and slatwall panels: move shelves, hooks and hanging rails in minutes, with no drilling.",
  },
  {
    icon: PaintRoller,
    problem: "Paint chips and rust shows after one monsoon",
    solution:
      "7-tank pre-treatment before a 60–80 micron powder coat, backed by a reliable product warranty.",
  },
  {
    icon: CalendarCheck,
    problem: "New racks arrive after the festive rush starts",
    solution:
      "Our own factory and fitters, and the installation date written on your order.",
  },
];

export default function WhyShopOwnersSwitch() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f2f6ff] py-16 md:py-12">
      
      {/* Background decorative shapes */}
      <div className="pointer-events-none absolute -left-32 top-[38%] h-[370px] w-[370px] rounded-full border-[70px] border-[#e6efff] opacity-80" />
      <div className="pointer-events-none absolute -bottom-52 -right-24 h-[400px] w-[400px] rounded-full bg-[#e7efff]" />

      <div className="relative mx-auto max-w-[1650px] px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">

          {/* Heading content */}
          <div className="relative z-10 py-2">
            <div className="mb-5 flex items-center gap-3">
              <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-wide text-[#ed690b] sm:text-base">
                Why Shop Owners Switch To Us
              </span>
              <span className="h-[2px] w-20 bg-[#ed690b] sm:w-28" />
            </div>

            <h2 className="max-w-[790px] text-[37px] font-black  tracking-[-1.5px] text-[#102746] sm:text-5xl ">
              Old Display Racks Making Your Shop Look{" "}
              <span className="text-[#ed690b]">Dated?</span>
            </h2>

            <p className="mt-6 max-w-[760px] text-base leading-[1.6] text-[#344155] sm:text-lg ">
              These are the four complaints we hear most from Delhi shop
              owners about their old displays, and what we do differently.
            </p>
          </div>

          {/* Hero image */}
          <div className="relative h-[270px] sm:h-[340px] lg:h-[400px]">
            {/* Orange outline */}
            <div
              className="absolute inset-0 bg-[#f47716]"
              style={{
                clipPath:
                  "polygon(12% 0, 100% 0, 100% 100%, 3% 100%, 0 91%, 0 85%)",
              }}
            />

            <div
              className="absolute bottom-[5px] right-0 top-0 w-[calc(100%-7px)] overflow-hidden"
              style={{
                clipPath:
                  "polygon(12% 0, 100% 0, 100% 100%, 3% 100%, 0 91%, 0 85%)",
              }}
            >
              <img
                src="/departmental_racks.webp"
                alt="Modern supermarket grocery display racks"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Complaint cards */}
        <div className="relative z-10 mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:mt-12 xl:grid-cols-4 xl:gap-4">

          {complaints.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group overflow-hidden rounded-[25px] border border-[#e4eaf4] bg-white shadow-[0_12px_28px_rgba(31,57,96,0.09)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(31,57,96,0.13)]"
              >
                {/* Problem */}
                <div className="flex min-h-[155px] items-center gap-4 bg-gradient-to-br from-[#fff3f0] to-[#fff8f6] px-5 py-6 sm:px-6">

                  {/* Icon */}
                  <div className="flex h-[85px] w-[100px] shrink-0 items-center justify-center border-r border-[#eadfdc] pr-4">
                    <Icon
                      strokeWidth={1.8}
                      className="h-12 w-12 text-[#102b4c] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Problem text */}
                  <div className="min-w-0">
                    <span className="mb-2 block text-[15px] font-extrabold uppercase text-[#ed690b] sm:text-base">
                      The Problem
                    </span>

                    <h3 className="text-[17px] font-extrabold leading-[1.4] tracking-[-0.4px] text-[#102746] sm:text-[19px]">
                      {item.problem}
                    </h3>
                  </div>
                </div>

                {/* Solution */}
                <div className="min-h-[190px] bg-white px-6 py-5 sm:px-7">

                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0 fill-[#08732b] text-white"
                      strokeWidth={2.5}
                    />

                    <span className="text-lg font-extrabold uppercase text-[#076326]">
                      Our Fix
                    </span>
                  </div>

                  <p className="text-[16px] leading-[1.5] text-[#354155] sm:text-[18px]">
                    {item.solution}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom right orange decorative shape */}
      <div
        className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-40 rotate-[35deg] bg-[#f47716]"
        style={{
          clipPath: "polygon(50% 0, 100% 0, 100% 100%, 0 100%)",
        }}
      />
    </section>
  );
}
