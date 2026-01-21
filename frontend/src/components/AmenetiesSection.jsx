import React from "react";

export default function AmenitiesSection({ items = [] }) {
  const normalized = items.map((it) =>
    typeof it === "string" ? { label: it, iconPath: null } : it
  );

  const fallbackIcon = () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="text-emerald-600"
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
    </svg>
  );

  return (
    <section className="
      bg-white rounded-3xl p-6
      border border-emerald-100
      shadow-sm
    ">
      <h2 className="text-xl font-semibold text-emerald-900 mb-6">
        Amenities
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {normalized.map((a, i) => (
          <div
            key={i}
            className="
              flex items-center justify-between
              p-4 rounded-2xl
              bg-emerald-50
              border border-emerald-100
            "
          >
            <div className="text-emerald-900 font-medium">
              {a.label}
            </div>

            <div
              className="
                w-11 h-11 rounded-full
                flex items-center justify-center shrink-0
                bg-white
                border border-emerald-100
              "
            >
              <img
                src={a.iconPath || "/icon.svg"}
                alt={a.label}
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = "none";
                  e.target.parentNode.appendChild(fallbackIcon());
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
