// src/components/PropertyCard.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import favoriteService from "../services/favoriteService";
import {
  Droplet,
  Zap,
  Route,
  ShieldCheck,
  Fence,
  Sun,
  Trees,
  Waves,
  Tractor,
  Home,
  Leaf
} from "lucide-react";

/* ================= AMENITY ICON MAP ================= */

const AMENITY_ICON_MAP = {
  water: Droplet,
  electricity: Zap,
  road: Route,
  security: ShieldCheck,
  fencing: Fence,
  irrigation: Waves,
  solar: Sun,
  plantation: Trees,
  tractor_access: Tractor,
  farm_house: Home,
  organic: Leaf
};

export default function PropertyCard({ property, isFavorited }) {
  const { user } = useAuth();
  const image = property.images?.[0]?.url || "/Farmland-Ownership.jpg";

  const [favorited, setFavorited] = useState(isFavorited);
  const [loadingFav, setLoadingFav] = useState(false);

  useEffect(() => {
    setFavorited(isFavorited);
  }, [isFavorited]);

  async function handleFavorite(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!user || loadingFav) return;

    setLoadingFav(true);
    try {
      const res = await favoriteService.toggle(property._id);
      if (res?.ok) setFavorited(res.favorited);
    } finally {
      setLoadingFav(false);
    }
  }

  const amenitiesToShow = (property.amenities || []).slice(0, 3);

  return (
    <article
      className="
        group
        bg-white
        rounded-2xl
        border border-gray-100
        overflow-hidden
       
        transition
      "
    >
      {/* IMAGE */}
      <div className="relative h-56 p-2 bg-white">
        <img
          src={image}
          alt={property.title}
          className="h-full w-full object-cover rounded-md"
        />

        <div className="absolute inset-0 " />

        {/* TAGS */}
        <div className="absolute top-4 left-4 flex gap-2">
          {property.status && (
            <span className="rounded-full bg-[#1d533f] px-3 py-1 text-xs font-medium text-white">
              {property.status}
            </span>
          )}
          {property?.effectivePackage?.visibility?.featured && (
            <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-medium text-gray-900">
              Featured
            </span>
          )}
        </div>

        {/* FAVORITE */}
        {user && (
          <button
            onClick={handleFavorite}
            className="
              absolute top-4 right-4
              flex h-9 w-9 items-center justify-center
              rounded-full
              bg-white/90
              backdrop-blur
              border border-white/40
              hover:bg-white
              transition
            "
          >
            <Heart
              size={16}
              className={
                favorited
                  ? "fill-red-500 text-red-500"
                  : "text-gray-400"
              }
            />
          </button>
        )}
      </div>

      {/* CONTENT */}
      <div className="space-y-4 p-5">
        {/* TITLE */}
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          <Link
            to={`/properties/${property._id}`}
            className="hover:underline"
          >
            {property.title}
          </Link>
        </h3>

        {/* PRICE (below title) */}
        <div className="text-sm font-semibold text-[#1d533f]">
          ₹{property.price?.toLocaleString()}
        </div>

        {/* ADDRESS */}
        <div className="flex items-start gap-2 text-sm text-gray-500">
          <MapPin size={16} className="mt-0.5 text-[#1d533f]" />
          <span className="line-clamp-1">{property.address}</span>
        </div>

        <div className="h-px bg-gray-100" />

        {/* AMENITIES */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
          {amenitiesToShow.map((amenity) => {
            const Icon = AMENITY_ICON_MAP[amenity];
            if (!Icon) return null;

            return (
              <div
                key={amenity}
                className="flex items-center gap-2"
              >
                <Icon size={16} className="text-[#1d533f]" />
                <span className="capitalize">
                  {amenity.replace(/_/g, " ")}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
