// src/components/FiltersSidebar.jsx
import React, { useState } from "react";

const LISTING_TYPES = [
  { key: "featured", label: "Featured" },
  { key: "trending", label: "Highly Recommended" },
  { key: "upcoming", label: "Recently Added" }
];

const AMENITIES = [
  { key: "water", label: "Water" },
  { key: "electricity", label: "Electricity" },
  { key: "road", label: "Road Access" },
  { key: "fencing", label: "Fencing" }
];

const FACILITIES = [
  { key: "security", label: "Security" },
  { key: "farm-house", label: "Farm House" },
  { key: "water-storage", label: "Water Storage" },
];

const AREA_UNITS = {
  acre: { label: "Acres", factor: 1, max: 50, min: 0 },
  cent: { label: "Cents", factor: 1 / 100, max: 5000, min: 0 },
  gunta: { label: "Guntas", factor: 1 / 40, max: 2000, min: 5 }
};

// Hardcoded list of all Indian states and union territories (alphabetical)
const ALL_STATES = [
  "All States",
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal"
];

export default function FiltersSidebar({
  onApply,
  onReset,
  initialFilters = {}
}) {
  const [listingType, setListingType] = useState(initialFilters.listingType || []);
  const [facilities, setFacilities] = useState(initialFilters.facilities || []);
  const [amenities, setAmenities] = useState(initialFilters.amenities || []);
  const [priceMin, setPriceMin] = useState(initialFilters.minPrice || 0);
  const [priceMax, setPriceMax] = useState(initialFilters.maxPrice || 50000000);
  const [areaUnit, setAreaUnit] = useState("acre");
  const [areaMin, setAreaMin] = useState(initialFilters.minArea || 0);
  const [areaMax, setAreaMax] = useState(initialFilters.maxArea || 10);
  const [selectedState, setSelectedState] = useState(initialFilters.state || "All States");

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
      amenities: amenities.length ? amenities : undefined,
      minPrice: priceMin || undefined,
      maxPrice: priceMax || undefined,
      minArea: areaMin ? normalizeArea(areaMin) : undefined,
      maxArea: areaMax ? normalizeArea(areaMax) : undefined,
      state: selectedState === "All States" ? undefined : selectedState,
    });
  }

  function resetFilters() {
    setListingType([]);
    setFacilities([]);
    setAmenities([]);
    setPriceMin(0);
    setPriceMax(50000000);
    setAreaUnit("acre");
    setAreaMin(0);
    setAreaMax(10);
    setSelectedState("All States");
    onReset();
  }

  return (
    <aside className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Filters</h3>

      {/* STATE DROPDOWN */}
      <FilterBlock title="State">
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-[#1d533f]/60 focus:ring-1 focus:ring-[#1d533f]/30"
        >
          {ALL_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </FilterBlock>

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

      {/* Amenities */}
      <FilterBlock title="Amenities">
        {AMENITIES.map(f => (
          <Checkbox
            key={f.key}
            checked={amenities.includes(f.key)}
            onChange={() => toggle(f.key, amenities, setAmenities)}
            label={f.label}
          />
        ))}
      </FilterBlock>

      {/* Facilities */}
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
          className="w-full mb-3 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#1d533f]/60"
        >
          {Object.entries(AREA_UNITS).map(([key, u]) => (
            <option key={key} value={key}>{u.label}</option>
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
          className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-[#1d533f] hover:bg-[#18432f] transition-colors"
        >
          Apply Filters
        </button>
        <button
          onClick={resetFilters}
          className="flex-1 py-2.5 rounded-xl text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-200 transition-colors"
        >
          Reset
        </button>
      </div>
    </aside>
  );
}

function FilterBlock({ title, children }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-3">{title}</p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Checkbox({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-gray-300 text-[#1d533f] focus:ring-[#1d533f]/30"
      />
      <span>{label}</span>
    </label>
  );
}

function RangeSlider({
  min, max, step, minValue, maxValue, onMinChange, onMaxChange,
}) {
  const leftPercent = ((minValue - min) / (max - min)) * 100;
  const rightPercent = ((maxValue - min) / (max - min)) * 100;
  const [activeThumb, setActiveThumb] = useState(null);

  const handleMin = (e) => {
    let newVal = Number(e.target.value);
    if (newVal > maxValue - step) newVal = maxValue - step;
    onMinChange(newVal);
  };

  const handleMax = (e) => {
    let newVal = Number(e.target.value);
    if (newVal < minValue + step) newVal = minValue + step;
    onMaxChange(newVal);
  };

  return (
    <div className="space-y-4">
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
          className="w-1/2 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#1d533f]/60"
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
          className="w-1/2 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:border-[#1d533f]/60"
          placeholder="Max"
        />
      </div>

      <div className="relative h-10 px-1 select-none">
        <div className="absolute inset-y-4 left-0 right-0 rounded-full bg-gray-200" />
        <div
          className="absolute h-2 top-5 rounded-full bg-[#1d533f] pointer-events-none"
          style={{
            left: `${Math.min(leftPercent, rightPercent)}%`,
            right: `${100 - Math.max(leftPercent, rightPercent)}%`,
          }}
        />
        <input
          type="range"
          min={min} max={max} step={step}
          value={minValue}
          onChange={handleMin}
          onMouseDown={() => setActiveThumb("min")}
          onTouchStart={() => setActiveThumb("min")}
          className="slider-thumb slider-min absolute inset-0 w-full"
          style={{ zIndex: activeThumb === "min" ? 10 : activeThumb === "max" ? 8 : 9 }}
        />
        <input
          type="range"
          min={min} max={max} step={step}
          value={maxValue}
          onChange={handleMax}
          onMouseDown={() => setActiveThumb("max")}
          onTouchStart={() => setActiveThumb("max")}
          className="slider-thumb slider-max absolute inset-0 w-full"
          style={{ zIndex: activeThumb === "max" ? 10 : activeThumb === "min" ? 8 : 9 }}
        />
        <style jsx>{`
          .slider-thumb {
            background: transparent;
            appearance: none;
            cursor: pointer;
            pointer-events: none;
          }
          .slider-thumb::-webkit-slider-thumb {
            pointer-events: all;
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #1d533f;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(29, 83, 63, 0.4);
            cursor: grab;
          }
          .slider-thumb:active::-webkit-slider-thumb {
            cursor: grabbing;
            transform: scale(1.15);
          }
          .slider-thumb::-moz-range-thumb {
            pointer-events: all;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #1d533f;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(29, 83, 63, 0.4);
            cursor: grab;
          }
          .slider-thumb::-webkit-slider-runnable-track { background: transparent; }
          .slider-thumb::-moz-range-track { background: transparent; }
        `}</style>
      </div>
    </div>
  );
}