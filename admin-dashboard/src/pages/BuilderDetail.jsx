import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import adminService from '../services/adminService';
import BuilderProperties from '../components/BuilderProperties'; // we'll create next

function BuilderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [builder, setBuilder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('properties');

  useEffect(() => {
    const fetchBuilder = async () => {
      try {
        const res = await adminService.getBuilder(id);
        setBuilder(res.builder);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBuilder();
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!builder) return <div className="text-red-400 text-center py-20">Builder not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{builder.companyName || 'Unnamed Builder'}</h1>
          <p className="text-gray-400 mt-1">
      Contact: {builder.contactPerson} • {builder.phone} • {builder.website || '—'}

          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-blue-600 rounded-xl hover:bg-blue-700">
            Edit Builder
          </button>
          <button className="px-4 py-2 bg-red-600/80 rounded-xl hover:bg-red-700">
            Delete
          </button>
        </div>
      </div>

      {/* Status Badge */}
      {/* <div className={`
        inline-block px-4 py-2 rounded-xl text-sm font-medium
        ${builder.verificationStatus === 'verified' ? 'bg-green-600/40 text-green-300' :
          builder.verificationStatus === 'rejected' ? 'bg-red-600/40 text-red-300' :
          'bg-yellow-600/40 text-yellow-300'}
      `}>
        Verification: {builder.verificationStatus.toUpperCase()}
      </div> */}

      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-6 py-3 font-medium ${activeTab === 'properties' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-gray-400'}`}
        >
          Properties
        </button>
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 font-medium ${activeTab === 'overview' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-gray-400'}`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-6 py-3 font-medium ${activeTab === 'notes' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-gray-400'}`}
        >
          Notes & Documents
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-[#1e2229] rounded-2xl p-6">
        {activeTab === 'properties' && (
          <BuilderProperties builderId={id} builderName={builder.companyName} />
        )}

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Basic Info</h3>
              <p><strong>Company:</strong> {builder.companyName || '—'}</p>
              <p><strong>Website:</strong> {builder.website ? <a href={builder.website} target="_blank" className="text-blue-400">Visit</a> : '—'}</p>
              <p><strong>WhatsApp:</strong> {builder.whatsapp || '—'}</p>
            </div>
            {/* Add more sections like stats, verification docs preview */}
          </div>
        )}

        {activeTab === 'notes' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Admin Notes</h3>
            <textarea
              className="w-full h-32 bg-[#181b20] rounded-xl p-4 text-gray-200 border border-gray-700"
              placeholder="Internal notes about this builder..."
              defaultValue={builder.notes || ''}
            />
            <button className="mt-4 px-4 py-2 bg-blue-600 rounded-xl">Save Notes</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BuilderDetail;