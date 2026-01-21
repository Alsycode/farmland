  import React, { useState, useEffect } from 'react';
  import { Link } from 'react-router-dom';
  import adminService from '../services/adminService'; // ← create this service

  function BuildersList() {
    const [builders, setBuilders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const fetchBuilders = async () => {
        try {
          const res = await adminService.listBuilders();
          setBuilders(res.builders || []);
        } catch (err) {
          setError('Failed to load builders');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchBuilders();
    }, []);

    if (loading) return <div className="text-center py-10">Loading builders...</div>;
    if (error) return <div className="text-red-400 text-center py-10">{error}</div>;

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Builders</h1>
          <Link
  to="/builders/new"
  className="px-4 py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition"
>
  + Add New Builder
</Link>

        </div>

        <div className="bg-[#1e2229] rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[#242a32]">
              <tr>
                <th className="px-6 py-4">Company / Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Properties</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {builders.map(builder => (
                <tr key={builder._id} className="border-t border-gray-700 hover:bg-[#242a32]">
                  <td className="px-6 py-4">
                    <div className="font-medium">{builder.companyName || 'N/A'}</div>
                    <div className="text-sm text-gray-400">
                      {builder.user?.name} • {builder.user?.email}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {builder.phone || '—'}<br />
                    <span className="text-sm text-gray-400">{builder.whatsapp ? `WA: ${builder.whatsapp}` : ''}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      px-2 py-1 rounded-full text-xs
                       bg-green-600/30 text-green-400}
                    `}>
                     Verified
                    </span>
                  </td>
                  <td className="px-6 py-4">{builder.totalProperties || 0}</td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/builders/${builder._id}`}
                      className="text-blue-400 hover:text-blue-300 mr-4"
                    >
                      View
                    </Link>
                    <button className="text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
              ))}
              {builders.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-400">
                    No builders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  export default BuildersList;