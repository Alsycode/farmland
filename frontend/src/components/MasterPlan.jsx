import React, { useEffect, useState } from "react";

export default function MasterPlan({ src, alt = "Master plan" }) {
  const imgSrc = src || "/masterPlan.png";
  const [open, setOpen] = useState(false);
console.log("srccccc",src)
  // Close modal on ESC key (UNCHANGED)
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      {/* ================= MASTER PLAN CARD ================= */}
      <section
        className="
          bg-white rounded-3xl p-6
          border border-emerald-100
          shadow-sm
        "
      >
        <h2 className="text-xl font-semibold text-emerald-900 mb-4">
          Master Plan
        </h2>

        <div
          className="
            relative rounded-2xl overflow-hidden
            bg-emerald-50
            border border-emerald-100
            cursor-zoom-in
            group
          "
          onClick={() => setOpen(true)}
        >
          <img
            src={imgSrc}
            alt={alt}
            className="
              w-full h-auto rounded-2xl
              transition-transform duration-300
              group-hover:scale-[1.02]
            "
            loading="lazy"
          />

          {/* Hover hint */}
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-black/0
              group-hover:bg-black/30
              transition
            "
          >
            <span
              className="
                opacity-0 group-hover:opacity-100
                text-white text-sm px-4 py-2 rounded-full
                bg-black/60
              "
            >
              Click to view full screen
            </span>
          </div>
        </div>
      </section>

      {/* ================= FULLSCREEN MODAL ================= */}
      {open && (
        <div
          className="
            fixed inset-0 z-50
            bg-black/80
            flex items-center justify-center
            p-4
          "
          onClick={() => setOpen(false)}
        >
          <div
            className="
              relative w-full max-w-6xl max-h-full
              bg-white rounded-3xl p-4
              border border-emerald-100
              shadow-lg
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="
                absolute top-3 right-3
                w-10 h-10 rounded-full
                bg-white
                border border-emerald-100
                text-emerald-700 font-bold
                hover:bg-emerald-50
                transition
              "
              aria-label="Close"
            >
              ✕
            </button>

            <img
              src={imgSrc}
              alt={`${alt} fullscreen`}
              className="
                w-full h-[80vh]
                object-contain
                rounded-2xl
              "
            />
          </div>
        </div>
      )}
    </>
  );
}
