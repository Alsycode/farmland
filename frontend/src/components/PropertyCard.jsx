import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Building2, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import favoriteService from "../services/favoriteService";

/* ================= MOTION ================= */

const cardReveal = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function PropertyCard({ property }) {
  const image = property.images?.[0]?.url || "/Farmland-Ownership.jpg";

  const { user } = useAuth();
  const navigate = useNavigate();

  // Only relevant when user exists
  const [favorited, setFavorited] = useState(
    Boolean(property.isFavorited)
  );

  const [loadingFav, setLoadingFav] = useState(false);

  /* ================= FAVORITE HANDLER ================= */

  async function handleFavorite(e) {
    e.preventDefault();
    e.stopPropagation();

    if (!user) return;

    if (loadingFav) return;

    setLoadingFav(true);
    try {
      const res = await favoriteService.toggle(property._id);
      if (res?.ok) {
        setFavorited(res.favorited);
      }
    } catch (err) {
      console.error("Favorite toggle failed", err);
    } finally {
      setLoadingFav(false);
    }
  }

  return (
    <motion.div
      variants={cardReveal}
      className="
        relative group
        rounded-[28px]
        overflow-hidden
        bg-[#0b1518]
        text-white
        shadow-lg
        transition-transform duration-300
        hover:-translate-y-1
      "
    >
      {/* IMAGE */}
      <div className="relative h-[320px]">
        <img
          src={image}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

        {/* ❤️ FAVORITE — ONLY IF LOGGED IN */}
        {user && (
          <button
            onClick={handleFavorite}
            disabled={loadingFav}
            className="
              absolute top-4 right-4
              w-9 h-9 rounded-xl
              bg-white/90 backdrop-blur
              flex items-center justify-center
              shadow-sm
            "
          >
            <Heart
              size={16}
              className={
                favorited
                  ? "fill-red-500 text-red-500"
                  : "text-[#0f2f2a]"
              }
            />
          </button>
        )}

        {/* FEATURED */}
        {property.listingType?.includes("featured") && (
          <span className="
            absolute top-4 left-4
            px-3 py-1 rounded-full
            text-xs font-medium
            bg-white/15 border border-white/25
            backdrop-blur
          ">
            Featured
          </span>
        )}

        {/* TITLE + PRICE */}
        <div className="absolute bottom-24 left-0 right-0 px-5 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold leading-snug line-clamp-2">
              <Link to={`/properties/${property._id}`}>
                {property.title}
              </Link>
            </h3>

            <div className="shrink-0 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
              ₹{formatPrice(property.price)}
            </div>
          </div>

          <div className="space-y-1 text-xs text-white/80">
            <div className="flex items-start gap-1.5">
              <MapPin size={14} className="mt-0.5" />
              <span className="line-clamp-2">{property.address}</span>
            </div>

            {property.developer && (
              <div className="flex items-center gap-1.5">
                <Building2 size={14} />
                <span>{property.developer}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-4 pt-3">
        <Link
          to={`/properties/${property._id}`}
          className="
            block w-full
            text-center text-sm font-medium
            rounded-full
            bg-white text-[#0f2f2a]
            py-2.5
            hover:bg-[#f3f5f0]
            transition-colors
          "
        >
          View details
        </Link>
      </div>
    </motion.div>
  );
}

/* ================= HELPERS ================= */

function formatPrice(price) {
  if (!price) return "—";
  if (price >= 10000000) return (price / 10000000).toFixed(2) + "Cr";
  if (price >= 100000) return (price / 100000).toFixed(2) + "L";
  return price.toLocaleString();
}
