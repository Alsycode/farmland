import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PropertyCard from "../components/PropertyCard";

/* ================= MOTION TOKENS ================= */

const headerStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const gridStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
};

export default function PropertySection({ title, link, items, loading, error }) {
  return (
    <section
      className="
        bg-emerald-50/70           /* softer than solid #ecfdf5 */
        rounded-2xl
        border border-emerald-200/80
      shadow-[0_10px_30px_-6px_rgba(16,185,129,0.15)]
hover:shadow-[0_16px_40px_-8px_rgba(16,185,129,0.22)]
        px-5 py-10
        space-y-10
        sm:px-6 sm:py-12
        md:px-8 md:py-14
        transition-all duration-300
     
      "
    >
      {/* ================= HEADER ================= */}
      <motion.div
        className="flex flex-col items-center text-center gap-4"
        variants={headerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Decorative line */}
        <motion.span
          variants={fadeUp}
          className="w-12 h-1 rounded-full bg-emerald-400/60"
        />

        <motion.h2
          variants={fadeUp}
          className="
            text-2xl font-semibold tracking-tight text-gray-900
            sm:text-3xl md:text-3.5xl
          "
        >
          {title}
        </motion.h2>

        <motion.div variants={fadeUp}>
          <Link
            to={link}
            className="
              group inline-flex items-center gap-1.5
              text-sm font-medium
              text-emerald-700
              hover:text-emerald-800
              transition-colors
            "
          >
            View all
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* ================= CONTENT ================= */}
      <div className="rounded-2xl">
        {loading ? (
          <div className="py-12 text-center text-sm text-emerald-700/80">
            Loading properties...
          </div>
        ) : error ? (
          <div className="py-12 text-center text-sm text-red-600 font-medium">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-500">
            No properties found in this section
          </div>
        ) : (
          <motion.div
            className="
              grid grid-cols-1 gap-5
              sm:grid-cols-2 sm:gap-6
              lg:grid-cols-3 lg:gap-7
            "
            variants={gridStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {items.map((p) => (
              <motion.div
                key={p._id}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <PropertyCard property={p} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}