// path: src/components/TestimonialCarousel.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= MOTION ================= */

const sectionReveal = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const quoteSwap = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.25 }
  }
};

/* ================= SAMPLE DATA ================= */

const sample = [
  {
    id: 1,
    quote: "Found the perfect plot for my orchard. Smooth process!",
    author: "Ramesh K."
  },
  {
    id: 2,
    quote: "Great selection and honest owners. Visited 3 farms easily.",
    author: "Anita P."
  },
  {
    id: 3,
    quote: "Excellent support from the site to schedule visits.",
    author: "Vikram S."
  }
];

export default function TestimonialCarousel({
  items = sample,
  interval = 4500
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIdx(i => (i + 1) % items.length),
      interval
    );
    return () => clearInterval(t);
  }, [items.length, interval]);

  const cur = items[idx];

  return (
    <motion.section
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="
        relative
        z-10
          rounded-xl
        w-full
        bg-[#1d533f]
        py-20
        px-4
        sm:px-6
        mt-24
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          
          {/* LEFT — IMAGE */}
          <div className="relative min-h-[260px] sm:min-h-[320px] md:min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
              alt="Farmland owner"
              className="
                h-full w-full
                rounded-2xl
                object-cover
                shadow-md
              "
            />

            {/* FLOATING STAT */}
            <div
              className="
                absolute
                bottom-4
                left-4
                rounded-xl
                bg-white
                px-4
                py-3
                shadow-sm
              "
            >
              <p className="text-sm font-semibold text-[#1d533f]">
                7,000+
              </p>
              <p className="text-xs text-gray-600">
                Happy Landowners
              </p>
            </div>
          </div>

          {/* RIGHT — CONTENT */}
          <div className="flex flex-col justify-center space-y-6 text-white">
            <h3 className="text-2xl font-medium leading-tight sm:text-3xl">
              Trusted by farmland investors across regions
            </h3>

            <AnimatePresence mode="wait">
              <motion.div key={cur.id} {...quoteSwap}>
                <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                  “{cur.quote}”
                </p>
                <p className="mt-4 text-sm font-medium text-white/70">
                  — {cur.author}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTA */}
            <button
              className="
                w-fit
                rounded-xl
                bg-yellow-400
                px-6
                py-3
                text-sm
                font-medium
                text-[#1d533f]
                hover:bg-yellow-300
                focus:outline-none
                focus:ring-2
                focus:ring-yellow-400
              "
            >
              View Stories →
            </button>
          </div>
        </div>

        {/* ================= BOTTOM STATS ================= */}
        {/* <div
          className="
            mt-16
            flex
            flex-wrap
            justify-center
            gap-8
            text-center
            text-white
          "
        >
          {[
            { label: "Verified Deals", value: "1,200+" },
            { label: "Acres Sold", value: "18,000+" },
            { label: "Active Listings", value: "450+" },
            { label: "Years Experience", value: "12+" }
          ].map(stat => (
            <div key={stat.label} className="min-w-[120px]">
              <p className="text-xl font-semibold text-yellow-400">
                {stat.value}
              </p>
              <p className="text-xs text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div> */}
      </div>
    </motion.section>
  );
}
