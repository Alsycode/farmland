import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import adminService from '../services/adminService';

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  async function load() {
    try {
      const res = await adminService.getUserDetails(id);
      setData(res);  // API returns data directly
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setLoading(false);
    }
  }
  load();
}, [id]);


  if (loading) return <div className="text-gray-400">Loading…</div>;
  if (!data) return <div className="text-red-400">Failed to load user</div>;

  const { user, stats, bookings, favorites, messages } = data;

  const card =
    "bg-[#1e2229] rounded-2xl p-5 " +
    "shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]";

  return (
    <div className="text-gray-200 space-y-6">

      <button
        onClick={() => navigate(-1)}
        className="text-sm text-blue-400"
      >
        ← Back to users
      </button>

      {/* USER INFO */}
      <div className={card}>
        <h2 className="text-2xl font-semibold">{user.name}</h2>
        <p className="text-gray-400">{user.email}</p>
        <p className="text-sm text-gray-500 mt-1">
          Joined: {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">
        <Stat label="Visits Requested" value={stats.visitsRequested} />
        <Stat label="Upcoming Visits" value={stats.upcomingVisits} />
        <Stat label="Shortlisted" value={stats.favoritesCount} />
        {/* <Stat label="Unread Messages" value={stats.unreadMessages} /> */}
      </div>

      {/* BOOKINGS */}
      <Section title="Visit Requests">
        {bookings.length ? bookings.map(b => (
          <Row
            key={b._id}
            title={b.property?.title}
            meta={`${b.status} • ${new Date(b.preferredDate).toLocaleDateString()}`}
          />
        )) : <Empty />}
      </Section>

      {/* FAVORITES */}
      <Section title="Shortlisted Properties">
        {favorites.length ? favorites.map(f => (
          <Row
            key={f._id}
            title={f.property?.title}
            meta={`₹${f.property?.price?.toLocaleString() || '—'}`}
          />
        )) : <Empty />}
      </Section>

      {/* MESSAGES */}
 {/* MESSAGES */}
<Section title="Recent Messages">
  {messages.length ? messages.map(m => {
    const isUserMessage = m.from === user._id;

    return (
      <Row
        key={m._id}
        title={
          <div className="flex items-center gap-2">
            <span
              className={
                isUserMessage
                  ? "text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-400"
                  : "text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400"
              }
            >
              {isUserMessage ? "User" : "Manager"}
            </span>

            <span className="truncate">
              {m.content.slice(0, 80)}
            </span>
          </div>
        }
        meta={new Date(m.createdAt).toLocaleDateString()}
      />
    );
  }) : <Empty />}
</Section>

    </div>
  );
}

/* ---------- UI HELPERS ---------- */

function Stat({ label, value }) {
  return (
    <div className="bg-[#1e2229] rounded-xl p-4 text-center">
      <div className="text-xl font-semibold">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-[#1e2229] rounded-2xl p-5">
      <h3 className="text-sm text-gray-400 mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({ title, meta }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-300">{title}</span>
      <span className="text-gray-500">{meta}</span>
    </div>
  );
}

function Empty() {
  return <div className="text-sm text-gray-500">No data</div>;
}
