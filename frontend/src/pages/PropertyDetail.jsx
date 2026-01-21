import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import propertyService from '../services/propertyService';

import ImageGallery from '../components/ImageGallery';
import VisitForm from '../components/VisitForm';
import AmenitiesSection from '../components/AmenetiesSection';
import Masterplan from '../components/MasterPlan';
import Overview from '../components/Overview';
import Breadcrumbs from "../components/Breadcrumbs";

export default function PropertyDetail() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function fetchProperty() {
      try {
        const res = await propertyService.get(id);
        if (!mounted) return;
        setProperty(res.property || res.data || res);
      } catch (e) {
        setError(e?.message || 'Failed to load property');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProperty();
    return () => (mounted = false);
  }, [id]);

  if (error)
    return (
      <div className="text-red-600 text-center py-20 text-lg">
        {error}
      </div>
    );

  if (!loading && !property)
    return (
      <div className="text-emerald-700 text-center py-20 text-lg">
        Property not found
      </div>
    );

  const media = loading
    ? []
    : [
        ...(property.images || []).map(i => ({ type: 'image', url: i.url })),
        ...(property.videos || []).map(v => ({ type: 'video', url: v.url })),
      ];

  return (
    <div className="bg-[#ecfdf5] min-h-screen">

      {/* ================= PAGE HEADER (Search-style) ================= */}
      <header className="bg-gradient-to-b from-emerald-50 to-[#ecfdf5] border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-6 py-14">

          <Breadcrumbs />

          <div className="mt-6 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl font-semibold text-emerald-900">
              {loading ? "Loading property…" : property?.title}
            </h1>

            {!loading && (
              <p className="mt-3 text-sm text-emerald-700/80 leading-relaxed">
                {property?.address}
              </p>
            )}
          </div>

        </div>
      </header>

      {/* ================= PAGE CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">

          {/* ================= LEFT COLUMN ================= */}
          <div className="w-full lg:flex-1 space-y-8">

            {/* IMAGE GALLERY */}
            <div className="bg-white rounded-3xl overflow-hidden border border-emerald-100 shadow-sm">
              {loading ? (
                <div className="aspect-video bg-emerald-100 animate-pulse" />
              ) : (
                <ImageGallery media={media} />
              )}
            </div>

            {/* SUMMARY CARD */}
            <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm">
              {loading ? (
                <div className="space-y-4">
                  <div className="h-7 bg-emerald-100 rounded w-11/12 animate-pulse" />
                  <div className="h-5 bg-emerald-100 rounded w-9/12 animate-pulse" />
                  <div className="mt-6 flex gap-8">
                    <div className="space-y-2">
                      <div className="h-6 bg-emerald-100 rounded w-24 animate-pulse" />
                      <div className="h-4 bg-emerald-100 rounded w-16 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-6 bg-emerald-100 rounded w-28 animate-pulse" />
                      <div className="h-4 bg-emerald-100 rounded w-20 animate-pulse" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-8 text-sm">
                  <Stat
                    label="Price"
                    value={`₹${property.price?.toLocaleString() || '—'}`}
                  />
                  <Stat
                    label="Area"
                    value={`${property.area || '—'} ${property.unit || ''}`}
                  />
                </div>
              )}
            </div>

            {/* OVERVIEW */}
            {!loading && <Overview />}

            {/* DESCRIPTION */}
            <section className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm">
              {loading ? (
                <div className="space-y-3">
                  {Array(6).fill(0).map((_, i) => (
                    <div
                      key={i}
                      className="h-4 bg-emerald-100 rounded animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="prose prose-lg max-w-none text-emerald-800"
                  dangerouslySetInnerHTML={{ __html: property.description }}
                />
              )}
            </section>

            {/* LOCATION MAP */}
            <section>
              {loading ? (
                <div className="h-[360px] bg-emerald-100 rounded-3xl animate-pulse" />
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-emerald-900 mb-3">
                    Location Map
                  </h3>
                  <div className="rounded-3xl overflow-hidden border border-emerald-100 shadow-sm">
                    <iframe
                      src="https://maps.google.com/maps?q=12.7226,77.2815&z=15&output=embed"
                      className="w-full h-[360px]"
                      style={{ border: 0 }}
                      loading="lazy"
                      title="Property Location"
                    />
                  </div>
                </>
              )}
            </section>

            {/* AMENITIES */}
            <AmenitiesSection items={loading ? [] : (property.amenities || [])} />

            {/* MASTER PLAN */}
            <Masterplan src={loading ? null : property.masterPlanImage} />
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <aside className="w-full lg:w-[360px]">
            <div className="lg:sticky lg:top-24">
              {loading ? (
                <div className="bg-white rounded-3xl p-6 space-y-4 border border-emerald-100 shadow-sm">
                  <div className="h-10 bg-emerald-100 rounded animate-pulse" />
                  <div className="h-10 bg-emerald-100 rounded animate-pulse" />
                  <div className="h-10 bg-emerald-100 rounded animate-pulse" />
                </div>
              ) : (
                <ContactCard property={property} />
              )}
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

/* ================= HELPER COMPONENTS ================= */

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-lg font-semibold text-emerald-900">
        {value}
      </div>
      <div className="text-sm text-emerald-700">
        {label}
      </div>
    </div>
  );
}

function ContactCard({ property }) {
  const whatsappLink = `https://wa.me/918891581416?text=${encodeURIComponent(
    `Hi, I'm interested in "${property.title}"`
  )}`;

  return (
    <div className="bg-white rounded-3xl p-6 space-y-5 border border-emerald-100 shadow-sm">
      <VisitForm propertyId={property._id} />

      <div className="grid grid-cols-2 gap-3 pt-3">
        <a
          href="tel:+918891581416"
          className="
            text-center py-3 rounded-xl
            border border-emerald-600
            text-emerald-700 font-medium
            hover:bg-emerald-600 hover:text-white transition
          "
        >
          Call
        </a>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="
            text-center py-3 rounded-xl
            bg-emerald-600 text-white font-semibold
            hover:opacity-90 transition
          "
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
