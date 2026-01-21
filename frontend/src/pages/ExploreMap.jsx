import React, { useEffect, useMemo, useState } from 'react';
import propertyService from '../services/propertyService';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';

/* ---------- LEAFLET ICON ---------- */
const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const PER_PAGE = 6;

export default function ExploreMap() {
  const [allProperties, setAllProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [center, setCenter] = useState([12.9716, 77.5946]);
  const [activeId, setActiveId] = useState(null);

  /* ===== FILTER STATE ===== */
  const [sort, setSort] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  /* ===== PAGINATION ===== */
  const [page, setPage] = useState(1);

  /* ================= FETCH ================= */
  useEffect(() => {
    let mounted = true;

    async function fetchProperties() {
      try {
        setLoading(true);
        const res = await propertyService.list({ limit: 500 });
        const items = res.items || [];

        const withGeo = items.filter(
          p =>
            p.location &&
            Array.isArray(p.location.coordinates) &&
            p.location.coordinates.length === 2
        );

        if (!mounted) return;

        setAllProperties(withGeo);

        if (withGeo.length) {
          const [lng, lat] = withGeo[0].location.coordinates;
          setCenter([lat, lng]);
        }
      } catch (err) {
        console.error('Failed to load map properties', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProperties();
    return () => (mounted = false);
  }, []);

  /* ================= FILTER + SORT ================= */
  const filtered = useMemo(() => {
    let list = [...allProperties];

    if (minPrice) list = list.filter(p => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter(p => p.price <= Number(maxPrice));

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [allProperties, sort, minPrice, maxPrice]);

  /* ================= PAGINATED ================= */
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  function focusProperty(p) {
    const [lng, lat] = p.location.coordinates;
    setCenter([lat, lng]);
    setActiveId(p._id);
  }

  return (
    <div className="bg-white">

      {/* ================= MAP HERO ================= */}
      <div className="relative h-[60vh] px-4 rounded-md w-full">
        <MapContainer
          center={center}
          zoom={7}
          className="h-full w-full z-0 rounded-md"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {filtered.map(p => {
            const [lng, lat] = p.location.coordinates;
            return (
              <Marker key={p._id} position={[lat, lng]} icon={markerIcon}>
                <Popup minWidth={220}>
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      ₹{p.price?.toLocaleString()} • {p.area} {p.unit}
                    </div>
                    <Link
                      to={`/properties/${p._id}`}
                      className="inline-block mt-2 px-3 py-1 rounded-md text-xs bg-emerald-700 text-white"
                    >
                      View details
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* ================= SEARCH BAR OVER MAP ================= */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl">
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-4 flex flex-wrap gap-4 items-center">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>

            <input
              type="number"
              placeholder="Min price"
              value={minPrice}
              onChange={e => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 rounded-lg border text-sm w-32"
            />

            <input
              type="number"
              placeholder="Max price"
              value={maxPrice}
              onChange={e => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 rounded-lg border text-sm w-32"
            />
          </div>
        </div>
      </div>

      {/* ================= LISTING SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-emerald-900">
            Farmland Listings
          </h2>
          <p className="text-sm text-emerald-700">
            {filtered.length} properties available
          </p>
        </div>

        {loading ? (
          <div className="text-gray-500">Loading properties…</div>
        ) : paginated.length === 0 ? (
          <div className="text-gray-500">No properties found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map(p => (
            <div
  key={p._id}
  onClick={() => focusProperty(p)}
  className={`
    group cursor-pointer bg-white rounded-2xl
    shadow-sm hover:shadow-md transition
    overflow-hidden
    ${activeId === p._id ? 'ring-2 ring-emerald-600' : ''}
  `}
>
  {/* IMAGE */}
  <div className="relative p-2 ">
    <img
      src={p.images?.[0]?.url || '/Farmland-Ownership.jpg'}
      alt={p.title}
      className="h-56 w-full object-cover rounded-md"
    />

    {/* BADGE */}
    <span className="
      absolute top-4 left-4
      bg-emerald-800 text-white text-xs font-medium
      px-3 py-1 rounded-full
    ">
      FOR SELL
    </span>
  </div>

  {/* CONTENT */}
  <div className="p-5 space-y-3">
    {/* TITLE + PRICE */}
    <div className="flex items-start justify-between gap-3">
      <h3 className="font-semibold text-base text-gray-900 leading-snug">
        {p.title}
      </h3>
      <span className="text-orange-500 font-semibold text-base shrink-0">
        ₹{p.price?.toLocaleString()}
      </span>
    </div>

    {/* LOCATION */}
    <div className="flex items-start gap-2 text-sm text-gray-500">
      <svg
        className="w-4 h-4 mt-0.5 shrink-0 text-emerald-700"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 10.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2.25c-4.556 0-8.25 3.694-8.25 8.25 0 6.188 8.25 11.25 8.25 11.25s8.25-5.062 8.25-11.25c0-4.556-3.694-8.25-8.25-8.25z"
        />
      </svg>
      <span className="line-clamp-1">
        {p.location?.address || 'Property location'}
      </span>
    </div>

    {/* DIVIDER */}
    <div className="h-px bg-gray-100" />

    {/* META */}
    <div className="grid grid-cols-3 gap-4 text-xs text-gray-600">
      <div className="flex items-center gap-1.5">
        <span className="font-medium text-gray-800">{p.beds || 0}</span>
        <span>Beds</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="font-medium text-gray-800">{p.baths || 0}</span>
        <span>Baths</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="font-medium text-gray-800">
          {p.area}
        </span>
        <span>{p.unit}</span>
      </div>
    </div>

    {/* CTA */}
    <Link
      to={`/properties/${p._id}`}
      onClick={e => e.stopPropagation()}
      className="
        inline-block mt-2 text-sm font-medium
        text-emerald-700 hover:text-emerald-900
      "
    >
      View details →
    </Link>
  </div>
</div>
            ))}
          </div>
        )}

        {/* ================= PAGINATION ================= */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-4 py-2 rounded-lg text-sm bg-white shadow-sm disabled:opacity-40"
            >
              Prev
            </button>

            <span className="text-sm text-emerald-800">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="px-4 py-2 rounded-lg text-sm bg-white shadow-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
