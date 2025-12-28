// path: src/pages/Search.jsx
import React, { useEffect, useState } from 'react';
import propertyService from '../services/propertyService';
import SearchForm from '../components/SearchForm';
import FiltersSidebar from '../components/FiltersSidebar';
import PropertyList from '../components/PropertyList';
import Pagination from '../components/Pagination';

export default function Search() {
  const [filters, setFilters] = useState({});
  const [q, setQ] = useState('');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const [limit] = useState(12);

  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function buildParams() {
    const params = { page, limit };
    if (q) params.q = q;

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
    fetchList();
    // eslint-disable-next-line
  }, [page, filters, q]);

  /* ================= SKELETON COMPONENT ================= */
  const PropertySkeleton = () => (
    <div className="rounded-2xl overflow-hidden bg-[#eef2df] shadow-[6px_6px_14px_rgba(163,175,147,0.55)] animate-pulse">
      {/* Image */}
      <div className="aspect-[4/3] bg-[#d7decf]/60" />

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="h-7 w-4/5 bg-[#d7decf]/70 rounded-lg" />
        <div className="h-5 w-3/5 bg-[#d7decf]/50 rounded" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-[#d7decf]/40 rounded" />
          <div className="h-4 w-11/12 bg-[#d7decf]/40 rounded" />
          <div className="h-4 w-9/12 bg-[#d7decf]/40 rounded" />
        </div>

        <div className="flex justify-between items-center pt-4">
          <div className="h-9 w-36 bg-[#d7decf]/70 rounded-xl" />
          <div className="h-10 w-24 bg-[#5a6f4d]/30 rounded-xl" />
        </div>
      </div>
    </div>
  );

  const ListViewSkeleton = () => (
    <div className="flex gap-6 p-6 rounded-2xl bg-[#eef2df] shadow-[6px_6px_14px_rgba(163,175,147,0.55)] animate-pulse">
      <div className="w-56 h-40 bg-[#d7decf]/60 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-4">
        <div className="h-8 w-3/4 bg-[#d7decf]/70 rounded-lg" />
        <div className="h-6 w-1/2 bg-[#d7decf]/50 rounded" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-[#d7decf]/40 rounded" />
          <div className="h-4 w-full bg-[#d7decf]/40 rounded" />
          <div className="h-4 w-5/6 bg-[#d7decf]/40 rounded" />
        </div>
        <div className="h-10 w-28 bg-[#5a6f4d]/30 rounded-xl self-start mt-4" />
      </div>
    </div>
  );

  return (
    <div className="bg-[#eef2df] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* FILTERS SIDEBAR */}
        <div className="lg:sticky lg:top-24 h-fit">
          <FiltersSidebar
            initialFilters={filters}
            onApply={(f) => {
              setFilters(f);
              setPage(1);
            }}
            onReset={() => {
              setFilters({});
              setPage(1);
            }}
          />
        </div>

        {/* MAIN RESULTS AREA */}
        <div className="lg:col-span-3 space-y-6">
          {/* TOP BAR: Search + View Toggle */}
          <div
            className="
              p-5 rounded-3xl bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
              flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between
            "
          >
            <SearchForm
              initialQuery={q}
              onSearch={(v) => {
                setQ(v);
                setPage(1);
              }}
            />

            <div className="flex gap-3">
              {['grid', 'list'].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`
                    px-5 py-2.5 rounded-xl text-sm font-medium capitalize transition-all
                    ${view === v
                      ? 'bg-[#5a6f4d] text-white shadow-[6px_6px_14px_rgba(90,111,77,0.45)]'
                      : 'bg-[#eef2df] text-[#3f4f3f] shadow-[4px_4px_10px_rgba(163,175,147,0.55)]'
                    }
                  `}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* RESULTS CARD */}
          <div
            className="
              rounded-3xl bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
              overflow-hidden
            "
          >
            <div className="p-8">
              {loading ? (
                <div className="space-y-8">
                  {/* Responsive skeleton based on current view */}
                  {view === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[...Array(6)].map((_, i) => (
                        <PropertySkeleton key={i} />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {[...Array(6)].map((_, i) => (
                        <ListViewSkeleton key={i} />
                      ))}
                    </div>
                  )}

                  {/* Pagination Skeleton */}
                  <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="h-5 w-72 bg-[#d7decf]/50 rounded-lg animate-pulse" />
                    <div className="flex gap-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-10 w-10 bg-[#d7decf]/60 rounded-xl animate-pulse" />
                      ))}
                    </div>
                  </div>
                </div>
              ) : error ? (
                <p className="text-center text-red-600 font-medium">{error}</p>
              ) : items.length === 0 ? (
                <p className="text-center text-[#6b7a5e] text-lg">No properties found.</p>
              ) : (
                <>
                  <PropertyList items={items} view={view} />

                  <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[#3f4f3f]">
                    <span className="text-sm">
                      Page <strong>{meta.page}</strong> of <strong>{meta.totalPages}</strong> —{' '}
                      <strong>{meta.total}</strong> results
                    </span>
                    <Pagination
                      page={meta.page}
                      totalPages={meta.totalPages}
                      onPageChange={(p) => setPage(p)}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Global pulse animation */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}