// path: src/components/FiltersSidebar.jsx
import React, { useState } from "react";

/* ================= CONSTANTS ================= */

const LISTING_TYPES = [
  { key: "featured", label: "Featured" },
  { key: "trending", label: "Highly Recommended" },
  { key: "upcoming", label: "Recently Added" }
];

const FACILITIES = [
  { key: "water", label: "Water" },
  { key: "electricity", label: "Electricity" },
  { key: "road", label: "Road Access" },
  { key: "fencing", label: "Fencing" }
];

const AREA_UNITS = {
  acre: { label: "Acres", factor: 1, max: 50 },
  cent: { label: "Cents", factor: 1 / 100, max: 5000 },
  gunta: { label: "Guntas", factor: 1 / 40, max: 2000 }
};

/* ================= COMPONENT ================= */

export default function FiltersSidebar({
  onApply,
  onReset,
  initialFilters = {}
}) {
  const [listingType, setListingType] = useState(initialFilters.listingType || []);
  const [facilities, setFacilities] = useState(initialFilters.facilities || []);

  const [priceMin, setPriceMin] = useState(initialFilters.minPrice || 0);
  const [priceMax, setPriceMax] = useState(initialFilters.maxPrice || 50000000);

  const [areaUnit, setAreaUnit] = useState("acre");
  const [areaMin, setAreaMin] = useState(initialFilters.minArea || 0);
  const [areaMax, setAreaMax] = useState(initialFilters.maxArea || 10);

  function toggle(value, list, setter) {
    setter(
      list.includes(value)
        ? list.filter(v => v !== value)
        : [...list, value]
    );
  }

  function normalizeArea(value) {
    return value * AREA_UNITS[areaUnit].factor;
  }

  function applyFilters() {
    onApply({
      listingType: listingType.length ? listingType : undefined,
      facilities: facilities.length ? facilities : undefined,
      minPrice: priceMin || undefined,
      maxPrice: priceMax || undefined,
      minArea: areaMin ? normalizeArea(areaMin) : undefined,
      maxArea: areaMax ? normalizeArea(areaMax) : undefined
    });
  }

  function resetFilters() {
    setListingType([]);
    setFacilities([]);
    setPriceMin(0);
    setPriceMax(50000000);
    setAreaUnit("acre");
    setAreaMin(0);
    setAreaMax(10);
    onReset();
  }

  return (
    <aside
      className="
        p-6 rounded-3xl
        bg-[#eef2df]
        border border-[#d7decf]
        shadow-[6px_6px_14px_rgba(163,175,147,0.55)]
        space-y-6
      "
    >
      <h3 className="text-lg font-semibold text-[#2f3a2f]">
        Filters
      </h3>

      {/* CATEGORY */}
      <FilterBlock title="Category">
        {LISTING_TYPES.map(t => (
          <Checkbox
            key={t.key}
            checked={listingType.includes(t.key)}
            onChange={() => toggle(t.key, listingType, setListingType)}
            label={t.label}
          />
        ))}
      </FilterBlock>

      {/* FACILITIES */}
      <FilterBlock title="Facilities">
        {FACILITIES.map(f => (
          <Checkbox
            key={f.key}
            checked={facilities.includes(f.key)}
            onChange={() => toggle(f.key, facilities, setFacilities)}
            label={f.label}
          />
        ))}
      </FilterBlock>

      {/* PRICE */}
      <FilterBlock title="Price Range (₹)">
        <RangeSlider
          min={0}
          max={50000000}
          step={50000}
          minValue={priceMin}
          maxValue={priceMax}
          onMinChange={setPriceMin}
          onMaxChange={setPriceMax}
        />
      </FilterBlock>

      {/* AREA */}
      <FilterBlock title="Land Area">
        <select
          value={areaUnit}
          onChange={e => {
            setAreaUnit(e.target.value);
            setAreaMin(0);
            setAreaMax(AREA_UNITS[e.target.value].max / 5);
          }}
          className="
            w-full mb-3 px-3 py-2 rounded-xl
            bg-[#eef2df]
            border border-[#d7decf]
            text-sm
          "
        >
          {Object.entries(AREA_UNITS).map(([key, u]) => (
            <option key={key} value={key}>
              {u.label}
            </option>
          ))}
        </select>

        <RangeSlider
          min={0}
          max={AREA_UNITS[areaUnit].max}
          step={1}
          minValue={areaMin}
          maxValue={areaMax}
          onMinChange={setAreaMin}
          onMaxChange={setAreaMax}
        />
      </FilterBlock>

      {/* ACTIONS */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={applyFilters}
          className="
            flex-1 py-2 rounded-xl text-sm font-semibold text-white
            bg-[#5a6f4d]
            shadow-[6px_6px_14px_rgba(90,111,77,0.45)]
          "
        >
          Apply
        </button>

        <button
          onClick={resetFilters}
          className="
            flex-1 py-2 rounded-xl text-sm
            text-[#3f4f3f]
            bg-[#eef2df]
            shadow-[4px_4px_10px_rgba(163,175,147,0.55)]
          "
        >
          Reset
        </button>
      </div>
    </aside>
  );
}

/* ================= HELPERS ================= */

function FilterBlock({ title, children }) {
  return (
    <div>
      <p className="text-sm font-medium text-[#3f4f3f] mb-3">
        {title}
      </p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Checkbox({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2 text-sm text-[#6b7a5e]">
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

/* ================= DUAL-THUMB SLIDER ================= */

/* ================= DUAL-THUMB SLIDER (FIXED) ================= */
function RangeSlider({
  min,
  max,
  step,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
}) {
  // We keep the values as provided – we do NOT force min ≤ max here
  // (you can change this if you never want them to cross)
  const leftPercent = ((minValue - min) / (max - min)) * 100;
  const rightPercent = ((maxValue - min) / (max - min)) * 100;

  const [activeThumb, setActiveThumb] = useState(null); // "min" | "max" | null

  const handleMin = (e) => {
    let newVal = Number(e.target.value);
    // Optional: prevent min from going past max
    if (newVal > maxValue - step) newVal = maxValue - step;
    onMinChange(newVal);
  };

  const handleMax = (e) => {
    let newVal = Number(e.target.value);
    // Optional: prevent max from going below min
    if (newVal < minValue + step) newVal = minValue + step;
    onMaxChange(newVal);
  };

  return (
    <div className="space-y-4">
      {/* Manual number inputs */}
      <div className="flex gap-2">
        <input
          type="number"
          value={minValue}
          onChange={(e) => {
            let val = Number(e.target.value);
            if (val < min) val = min;
            if (val > maxValue) val = maxValue;
            onMinChange(val);
          }}
          className="w-1/2 px-3 py-2 rounded-xl bg-[#eef2df] border border-[#d7decf] text-sm"
          placeholder="Min"
        />
        <input
          type="number"
          value={maxValue}
          onChange={(e) => {
            let val = Number(e.target.value);
            if (val > max) val = max;
            if (val < minValue) val = minValue;
            onMaxChange(val);
          }}
          className="w-1/2 px-3 py-2 rounded-xl bg-[#eef2df] border border-[#d7decf] text-sm"
          placeholder="Max"
        />
      </div>

      {/* Slider container */}
      <div className="relative h-12 px-3 select-none">
        {/* Background track */}
        <div className="absolute inset-y-5 left-0 right-0 rounded-full bg-[#d7decf]" />

        {/* Filled track between thumbs */}
        <div
          className="absolute h-3 top-5 rounded-full bg-[#5a6f4d] pointer-events-none"
          style={{
            left: `${Math.min(leftPercent, rightPercent)}%`,
            right: `${100 - Math.max(leftPercent, rightPercent)}%`,
          }}
        />

        {/* Min slider (lower thumb) */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          onChange={handleMin}
          onMouseDown={() => setActiveThumb("min")}
          onTouchStart={() => setActiveThumb("min")}
          className="slider-thumb slider-min"
          style={{
            zIndex: activeThumb === "min" ? 10 : activeThumb === "max" ? 8 : 9,
          }}
        />

        {/* Max slider (upper thumb) */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={handleMax}
          onMouseDown={() => setActiveThumb("max")}
          onTouchStart={() => setActiveThumb("max")}
          className="slider-thumb slider-max"
          style={{
            zIndex: activeThumb === "max" ? 10 : activeThumb === "min" ? 8 : 9,
          }}
        />

        {/* Global styles for the thumbs & track */}
        <style jsx>{`
          .slider-thumb {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: transparent;
            appearance: none;
            cursor: pointer;
            pointer-events: none; /* important: only thumb gets events */
          }

          /* Thumb styling */
          .slider-thumb::-webkit-slider-thumb {
            pointer-events: all; /* re-enable events on thumb */
            appearance: none;
            height: 28px;
            width: 28px;
            border-radius: 50%;
            background: #5a6f4d;
            border: 4px solid white;
            box-shadow: 0 4px 12px rgba(90, 111, 77, 0.6);
            cursor: grab;
          }

          .slider-thumb:active::-webkit-slider-thumb {
            cursor: grabbing;
            transform: scale(1.15);
          }

          .slider-thumb::-moz-range-thumb {
            pointer-events: all;
            height: 24px;
            width: 24px;
            border-radius: 50%;
            background: #5a6f4d;
            border: 4px solid white;
            box-shadow: 0 4px 12px rgba(90, 111, 77, 0.6);
            cursor: grab;
          }

          /* Hide the default track */
          .slider-thumb::-webkit-slider-runnable-track {
            background: transparent;
          }
          .slider-thumb::-moz-range-track {
            background: transparent;
          }
        `}</style>
      </div>
    </div>
  );
}

