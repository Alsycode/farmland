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
    transition: { duration: 0.35 }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.25 }
  }
};

/* ================= SAMPLE ================= */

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
  interval = 4000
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
        w-full
        bg-[#ecfdf5]
        px-4 py-16
        sm:px-6 sm:py-20
        md:py-24
      "
    >
      <div className="mx-auto max-w-4xl">
        <div
          className="
            relative
            rounded-2xl
            bg-white
            px-6 py-10
            sm:px-10 sm:py-12
            md:px-14
            text-center
            shadow-sm
          "
        >
          {/* Accent */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#215f46]/10">
              <span className="text-xl text-[#215f46]">“</span>
            </div>
          </div>

          {/* QUOTE */}
          <AnimatePresence mode="wait">
            <motion.div key={cur.id} {...quoteSwap}>
              <p
                className="
                  text-base
                  sm:text-lg
                  md:text-xl
                  leading-relaxed
                  text-[#215f46]
                  font-light
                "
              >
                {cur.quote}
              </p>

              <p className="mt-5 text-sm font-medium text-[#215f46]/80">
                — {cur.author}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* DOTS */}
          <div className="mt-8 flex justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`
                  h-2 rounded-full transition-all
                  ${i === idx
                    ? "w-6 bg-[#215f46]"
                    : "w-2 bg-[#215f46]/30 hover:bg-[#215f46]/50"}
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
