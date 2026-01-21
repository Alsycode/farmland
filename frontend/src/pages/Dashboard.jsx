import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import bookingService from '../services/bookingService';
import favoriteService from '../services/favoriteService';

export default function Dashboard() {
  const { user } = useAuth();
  const [myBookings, setMyBookings] = useState([]);
  const [myFavorites, setMyFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
console.log("user",user)
  useEffect(() => {
    if (!user) return;
    let mounted = true;

    async function loadAll() {
      setLoading(true);
      setError(null);
      try {
        const bookingsRes = await bookingService
          .list({ me: true, limit: 50, populate: 'messages property' });

        const bookings =
          bookingsRes.items ||
          bookingsRes.data ||
          bookingsRes.bookings ||
          [];

        const favRes = await favoriteService
          .list({ limit: 100 })
          .catch(() => ({ items: [] }));

        const favs =
          favRes.items || favRes.data || favRes.favorites || [];

        if (!mounted) return;
        setMyBookings(bookings);
        setMyFavorites(favs);
      } catch (err) {
        if (mounted)
          setError(
            err?.response?.data?.error ||
              err.message ||
              'Failed to load dashboard'
          );
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadAll();
    return () => {
      mounted = false;
    };
  }, [user]);

  async function cancelBooking(bookingId) {
  const confirm = window.confirm(
    'Are you sure you want to cancel this booking?'
  );
  if (!confirm) return;

  try {
    await bookingService.update(bookingId, {
      status: 'cancelled'
    });

    // Update UI immediately (no reload needed)
    setMyBookings(prev =>
      prev.map(b =>
        b._id === bookingId
          ? { ...b, status: 'cancelled' }
          : b
      )
    );
  } catch (err) {
    alert(
      err?.response?.data?.error ||
        'Failed to cancel booking'
    );
  }
}

  if (!user) {
    return (
      <div className="bg-[#eef4ee] min-h-screen flex items-center justify-center text-green-800">
        Please
        <a href="/login" className="text-green-600 underline ml-1">
          login
        </a>
        to view your dashboard.
      </div>
    );
  }

  const card =
    'bg-[#eef4ee] rounded-3xl p-6 shadow-[6px_6px_12px_#cfd8cf,-6px_-6px_12px_#ffffff]';

  const inset =
    'bg-[#eef4ee] rounded-2xl p-4 shadow-[inset_3px_3px_6px_#cfd8cf,inset_-3px_-3px_6px_#ffffff]';

  return (
    <div className="min-h-screen bg-[#eef4ee] px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-10">

        <h2 className="text-3xl font-semibold text-green-900">
          My Dashboard
        </h2>

        {loading ? (
          <div className="text-green-700">Loading…</div>
        ) : error ? (
          <div className="text-red-600">{error}</div>
        ) : (
          <>
            {/* ================= VISIT REQUESTS ================= */}
            <section className={card}>
              <h3 className="font-semibold text-green-900 mb-6">
                My visit requests
              </h3>

              {myBookings.length === 0 ? (
                <div className="text-green-700">
                  No visit requests yet.
                </div>
              ) : (
                <div className="space-y-5">
                  {myBookings.map((b) => (
                    <div
                      key={b._id}
                      className={`${inset} flex flex-col gap-4`}
                    >
                      {/* BOOKING HEADER */}
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                        <div>
                          <div className="font-medium text-green-900">
                            {b.property?.title || 'Property'}
                          </div>
                          <div className="text-xs text-green-700">
                            Requested:{' '}
                            {new Date(b.preferredDate).toLocaleString()}
                          </div>

                          {b.adminProposedDate && (
                            <div className="text-xs text-green-800 mt-1">
                              Scheduled:{' '}
                              {new Date(
                                b.adminProposedDate
                              ).toLocaleDateString()}
                              {b.adminProposedTime
                                ? ` at ${b.adminProposedTime}`
                                : ''}
                            </div>
                          )}
                        </div>

                        <div className="flex sm:flex-col sm:items-end gap-2">
                      <span
  className={`text-xs font-medium capitalize ${
    b.status === 'cancelled'
      ? 'text-red-600'
      : b.status === 'confirmed'
      ? 'text-green-700'
      : 'text-amber-600'
  }`}
>
  {b.status}
</span>


                          {b.status !== 'cancelled' && (
                            <button
                              onClick={() => cancelBooking(b._id)}
                              className="text-xs text-red-600 hover:underline"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>

                      {/* ================= CONVERSATION ================= */}
                      {b.messages?.length > 0 && (
                        <div className="border-t border-green-200 pt-3 space-y-2">
                          {b.messages.map((m) => {
                            const isUser =
                              String(m.from._id) === String(user._id);
console.log("frommm",m.from)
                            return (
                              <div
                                key={m._id}
                                className={`text-sm ${
                                  isUser
                                    ? 'text-green-800'
                                    : 'text-blue-700'
                                }`}
                              >
                                <span className="font-medium">
                                  {isUser ? 'You:' : 'Admin:'}
                                </span>{' '}
                                {m.content}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* ================= SECONDARY GRID ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* SHORTLIST */}
              <section className={card}>
                <h3 className="font-semibold text-green-900 mb-4">
                  My shortlist
                </h3>

                {myFavorites.length > 0 ? (
                  <div className="space-y-3 text-sm">
                    {myFavorites.map((f) => (
                      <div
                        key={f._id}
                        className="flex justify-between items-center"
                      >
                        <span className="text-green-800">
                          {f.property?.title || f.property}
                        </span>
                        <div className="flex gap-3">
                          <a
                            href={`/properties/${f.property?._id || f.property}`}
                            className="text-green-700 hover:underline"
                          >
                            View
                          </a>
                          <button
                            onClick={() => removeFavorite(f._id)}
                            className="text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-green-700">
                    No favorites yet.
                  </div>
                )}
              </section>

              {/* ACCOUNT */}
              <section className={card}>
                <h3 className="font-semibold text-green-900 mb-4">
                  Account
                </h3>
                <div className="space-y-2 text-sm text-green-800">
                  <div>
                    <span className="font-medium">Name:</span> {user.name}
                  </div>
                  <div>
                    <span className="font-medium">Email:</span> {user.email}
                  </div>
                </div>
              </section>

            </div>
          </>
        )}
      </div>
    </div>
  );
}
