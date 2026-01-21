import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../services/adminService';

function BuilderProperties({ builderId, builderName }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await adminService.getPropertiesByBuilder(builderId);
        setProperties(res.items || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [builderId]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">
          Properties by {builderName || 'this builder'}
        </h2>
        <Link
          to={`/properties/new?builderId=${builderId}`}
          className="px-4 py-2 bg-green-600 rounded-xl hover:bg-green-700 transition"
        >
          + Add New Property
        </Link>
      </div>

      {loading ? (
        <p>Loading properties...</p>
      ) : properties.length === 0 ? (
        <p className="text-gray-400">No properties yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-max">
            <thead className="bg-[#242a32]">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Expires</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(prop => (
                <tr key={prop._id} className="border-t border-gray-700 hover:bg-[#242a32]">
                  <td className="px-4 py-3">{prop.title}</td>
                  <td className="px-4 py-3">{prop.packageSnapshot?.name || 'Basic'}</td>
                  <td className="px-4 py-3">
                    <span className={prop.status === 'published' ? 'text-green-400' : 'text-yellow-400'}>
                      {prop.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3">₹{prop.price?.toLocaleString() || '—'}</td>
                  <td className="px-4 py-3">{prop.views || 0}</td>
                  <td className="px-4 py-3">
                    {prop.packageSnapshot?.expiresAt
                      ? new Date(prop.packageSnapshot.expiresAt).toLocaleDateString()
                      : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <Link to={`/properties/${prop._id}`} className="text-blue-400 hover:text-blue-300 mr-3">
                      Edit
                    </Link>
                    <button className="text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BuilderProperties;