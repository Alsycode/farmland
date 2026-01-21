import React, { useEffect, useState } from 'react';
import propertyService from '../services/propertyService';
import favoriteService from '../services/favoriteService';
import { useAuth } from '../context/AuthContext';

import SearchForm from '../components/SearchForm';
import FiltersSidebar from '../components/FiltersSidebar';
import PropertyList from '../components/PropertyList';
import Pagination from '../components/Pagination';
import Breadcrumbs from "../components/Breadcrumbs";

export default function Search() {
  const { user } = useAuth();

  const [filters, setFilters] = useState({});
  const [q, setQ] = useState('');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const [limit] = useState(12);

  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [availableStates, setAvailableStates] = useState([]);

  function buildParams() {
    const params = { page, limit };
    if (q?.trim()) params.q = q.trim();

    Object.entries(filters).forEach(([key, value]) => {
      if (!value) return;
      if (Array.isArray(value)) {
        if (value.length) params[key] = value.join(',');
      } else {
        params[key] = value;
      }
    });

    return params;
  }

  async function fetchList() {
    setLoading(true);
    setError(null);
    try {
      const res = await propertyService.list(buildParams());
      setItems(res.items || []);
      setMeta(res.meta || meta);
    } catch (err) {
      setError(err?.message || 'Failed to load properties');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!user) {
      setFavoriteIds(new Set());
      return;
    }

    async function loadFavorites() {
      try {
        const res = await favoriteService.list({ limit: 500 });
        const favs = res.items || [];
        const ids = new Set(
          favs.map(f => String(f.property?._id || f.property))
        );
        setFavoriteIds(ids);
      } catch {}
    }

    loadFavorites();
  }, [user]);

  useEffect(() => {
    const states = new Set();
    items.forEach(p => {
      if (p.address) {
        const parts = p.address.split(',').map(v => v.trim());
        const state = parts[parts.length - 1];
        if (state) states.add(state);
      }
    });
    setAvailableStates(['All States', ...Array.from(states).sort()]);
  }, [items]);

  useEffect(() => {
    fetchList();
    // eslint-disable-next-line
  }, [page, filters, q]);

  return (
    <div className="bg-[#ecfdf5] min-h-screen">

      {/* ================= PAGE HEADER ================= */}
  {/* ================= PAGE HEADER ================= */}
<header className="bg-gradient-to-b from-emerald-50 to-[#ecfdf5] border-b border-emerald-100">
  <div className="max-w-7xl mx-auto px-6 py-14">

    <Breadcrumbs />

    <div className="mt-6 max-w-3xl">
      <h1 className="text-3xl sm:text-4xl font-semibold text-emerald-900">
        Explore Farmland Properties
      </h1>

      <p className="mt-3 text-sm text-emerald-700/80 leading-relaxed">
        Discover agricultural land, farmland investments, and rural properties
        tailored to your location and preferences.
      </p>
    </div>

  </div>
</header>


      <div className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* ================= FILTER SIDEBAR ================= */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-3xl border border-gray-200">
            <FiltersSidebar
              initialFilters={filters}
              availableStates={availableStates}
              onApply={f => {
                setFilters(f);
                setPage(1);
              }}
              onReset={() => {
                setFilters({});
                setPage(1);
              }}
            />
          </div>
        </aside>

        {/* ================= RESULTS ================= */}
        <section className="lg:col-span-9 space-y-8">

          {/* TOP BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

            <SearchForm
              initialQuery={q}
              onSearch={v => {
                setQ(v);
                setPage(1);
              }}
            />

            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-500">
                {meta.total} results
              </span>

           <div className="flex gap-2">
  {["grid", "list"].map((v) => (
    <button
      key={v}
      onClick={() => setView(v)}
      className={`
        px-4 py-2 rounded-xl text-sm capitalize
        border transition
        focus:outline-none focus:ring-2 focus:ring-[#1d533f]/40
        ${
          view === v
            ? `
              bg-[#1d533f]
              text-white
              border-[#1d533f]
              shadow-sm
            `
            : `
              bg-white
              text-gray-700
              border-[#1d533f]/20
              hover:bg-[#1d533f]/5
              hover:border-[#1d533f]/40
            `
        }
      `}
    >
      {v}
    </button>
  ))}
</div>

            </div>
          </div>

          {/* LIST CONTAINER */}
          <div className="bg-white rounded-3xl border border-gray-200 p-6">

            {loading ? (
              <p className="text-gray-500">Loading…</p>
            ) : error ? (
              <p className="text-center text-red-600">{error}</p>
            ) : items.length === 0 ? (
              <p className="text-center text-gray-500">
                No properties found.
              </p>
            ) : (
              <>
                <PropertyList
                  items={items}
                  view={view}
                  favoriteIds={favoriteIds}
                />f

                {/* PAGINATION */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <span className="text-sm text-gray-500">
                    Page {meta.page} of {meta.totalPages}
                  </span>
                  <Pagination
                    page={meta.page}
                    totalPages={meta.totalPages}
                    onPageChange={p => setPage(p)}
                  />
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
