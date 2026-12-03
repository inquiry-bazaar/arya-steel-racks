"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import QuoteModal from "../QuoteModal";



const STATS = [
  { to: 15, suffix: "+", label: "Years of manufacturing" },
  { to: 5000, suffix: "+", label: "Stores and shops equipped" },
  { to: 25, suffix: "+", label: "States delivered to" },
  { to: 150, suffix: "+", label: "Numbers of employees" },
];

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setN(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      <span className="text-brand">{suffix}</span>
    </span>
  );
}





/* ---------- Section ---------- */

export default function Stats() {
  const reduce = useReducedMotion();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);



  return (
    <section id="about" className="relative overflow-x-clip bg-white py-10 lg:py-18">
      <div className="section-pad mx-auto w-full max-w-[1400px]">
   

        {/* ---------- stats band ---------- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mt-16 overflow-hidden rounded-3xl bg-[#0f1f4b] px-6 py-9 text-white lg:mt-24 lg:px-12 lg:py-12"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
          <dl className="grid grid-cols-2 gap-y-9 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col px-2 text-center lg:px-8">
                <dt className="order-2 mt-2 text-sm font-medium text-white/70">{s.label}</dt>
                <dd className="order-1 text-4xl font-extrabold leading-none tracking-tight lg:text-5xl">
                  {s.text ? s.text : <CountUp to={s.to} suffix={s.suffix} />}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <QuoteModal open={quoteOpen} onClose={closeQuote} />
    </section>
  );
}