import React from 'react';
import PropertyCard from './PropertyCard';

export default function PropertyList({
  items = [],
  view = 'grid',
  favoriteIds = new Set()
}) {
  if (!items.length) {
    return <div className="text-gray-500">No properties found.</div>;
  }

  if (view === 'list') {
    return (
      <div className="space-y-6">
        {items.map(p => (
          <div
            key={p._id}
            className="
              flex gap-6 p-6
              bg-white rounded-2xl
              border border-gray-200
            "
          >
            <img
              src={p.images?.[0]?.url || '/Farmland-Ownership.jpg'}
              alt={p.title}
              className="w-56 h-36 object-cover rounded-xl"
            />

            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg text-gray-900">
                  {p.title}
                </h3>
                <span className="text-orange-500 font-semibold">
                  ₹{p.price?.toLocaleString()}
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-1">
                {p.address}
              </p>

              <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                {p.description}
              </p>
            </div>

            <a
              href={`/properties/${p._id}`}
              className="
                self-center px-5 py-2.5
                rounded-xl text-sm font-medium
                bg-gray-900 text-white
              "
            >
              View
            </a>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map(p => (
        <PropertyCard
          key={p._id}
          property={p}
          isFavorited={favoriteIds.has(String(p._id))}
        />
      ))}
    </div>
  );
}
