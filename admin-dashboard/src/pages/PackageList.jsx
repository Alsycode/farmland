import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import packageService from '../services/packageService';

export default function PackageList() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const res = await packageService.list();
      setPackages(res.packages || []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="py-20 text-center">Loading…</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Packages</h1>
        <Link
          to="/packages/new"
          className="px-4 py-2 bg-blue-600 rounded-xl hover:bg-blue-700"
        >
          + New Package
        </Link>
      </div>

      <div className="bg-[#1e2229] rounded-2xl overflow-hidden">
        {packages.map(pkg => (
          <div
            key={pkg._id}
            onClick={() => navigate(`/packages/${pkg._id}`)}
            className="p-5 border-b border-gray-700 cursor-pointer hover:bg-[#242a32]"
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{pkg.name}</h3>
                <p className="text-sm text-gray-400">
                  ₹{pkg.price} • {pkg.durationDays} days
                </p>
              </div>

              <button
                onClick={e => {
                  e.stopPropagation();
                  packageService.remove(pkg._id).then(() => {
                    setPackages(s => s.filter(p => p._id !== pkg._id));
                  });
                }}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {packages.length === 0 && (
          <div className="p-6 text-center text-gray-400">
            No packages found
          </div>
        )}
      </div>
    </div>
  );
}
