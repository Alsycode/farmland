// path: src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import PropertySection from "../components/PropertySection";
import TestimonialCarousel from "../components/tesimonialCarousal";
import HomeBlogSlider from "../components/HomeBlogSlider";
import propertyService from "../services/propertyService";

/* ================= MOTION ================= */

const containerStagger = {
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
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

/* ================= HERO LOADING OVERLAY ================= */

function HeroLoadingOverlay() {
  return (
    <div
      className="
        absolute inset-0 z-20
        flex items-center justify-center
        bg-[#1d533f]/50
        backdrop-blur-sm
      "
      aria-busy="true"
      aria-label="Loading hero"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Soft pulse animation */}
        <div className="relative">
          <div className="h-16 w-16 rounded-full bg-emerald-300/30 animate-ping" />
          <div className="absolute inset-0 h-16 w-16 rounded-full bg-emerald-400/60" />
        </div>

        <p className="text-sm tracking-wide text-emerald-100">
          Preparing farmland listings…
        </p>
      </div>
    </div>
  );
}

/* ================= PAGE ================= */

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadAll() {
      try {
        const [featuredRes, trendingRes, upcomingRes] = await Promise.all([
          propertyService.list({ featured: true, limit: 3 }),
          propertyService.list({ trending: true, limit: 3 }),
          propertyService.list({ upcoming: true, limit: 3 })
        ]);

        if (!mounted) return;

        setFeatured(featuredRes?.items || featuredRes?.data || []);
        setTrending(trendingRes?.items || trendingRes?.data || []);
        setUpcoming(upcomingRes?.items || upcomingRes?.data || []);
      } catch {
        if (mounted) setError("Failed to load properties");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadAll();
    return () => (mounted = false);
  }, []);

  return (
    <div className="bg-emerald-50 text-gray-800 min-h-screen">
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="Farmland"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/40" />
        </div>

        {/* Loading animation */}
        {loading && <HeroLoadingOverlay />}

        {/* Hero content */}
        <motion.div
          className="relative z-10 mx-auto max-w-3xl space-y-8 text-center text-white"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-sm tracking-wide text-emerald-200"
          >
            Discover Land
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-tight md:text-5xl"
          >
            Discover fertile farmland
            <br />
            <span className="text-emerald-300">
              for a sustainable future
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto max-w-xl text-base text-emerald-100"
          >
            Buy verified agricultural land with clear titles, water access,
            and long-term value.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:justify-center"
          >
            <Link
              to="/search"
              className="
                px-7 py-3 rounded-xl
                bg-emerald-700
                text-white font-medium
                hover:bg-emerald-800
                transition
              "
            >
              Browse Properties
            </Link>

            <Link
              to="/explore"
              className="
                px-7 py-3 rounded-xl
                border border-white/40
                text-white font-medium
                hover:bg-white/10
                transition
              "
            >
              Explore Map
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="mx-auto px-6 lg:px-12 py-12 space-y-12">
        <PropertySection
          title="Featured Properties"
          link="/search?featured=true"
          items={featured}
          loading={loading}
          error={error}
        />

        <PropertySection
          title="Trending Properties"
          link="/search?trending=true"
          items={trending}
          loading={loading}
          error={error}
        />

        <PropertySection
          title="Upcoming Properties"
          link="/search?upcoming=true"
          items={upcoming}
          loading={loading}
          error={error}
        />

        <HomeBlogSlider />
        <TestimonialCarousel />
      </main>
    </div>
  );
}
