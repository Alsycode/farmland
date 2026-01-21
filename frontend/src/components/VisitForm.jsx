// src/components/VisitForm.jsx
import React, { useState } from 'react';
import api from '../services/apiClient';
import { useAuth } from '../context/AuthContext';
import LoginRequiredModal from './LoginRequiredModal';

export default function VisitForm({ propertyId, onSuccess }) {
  const { user } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [offeredPrice, setOfferedPrice] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setStatus(null);

    if (!user) {
      setShowLoginModal(true);
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/bookings', {
        propertyId,
        name,
        email,
        phone,
        preferredDate: date,
        offeredPrice: offeredPrice ? Number(offeredPrice) : undefined,
        message,
      });

      if (res && (res.status === 200 || res.status === 201)) {
        setStatus({ ok: true, msg: 'Visit request submitted successfully!' });

        setName('');
        setEmail('');
        setPhone('');
        setDate('');
        setOfferedPrice('');
        setMessage('');

        onSuccess && onSuccess(res.data);
      } else {
        setStatus({ ok: false, msg: 'Failed to submit request' });
      }
    } catch (err) {
      setStatus({
        ok: false,
        msg: err?.response?.data?.error || 'Network error, please try again',
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass = `
    w-full px-4 py-3 rounded-xl text-sm
    bg-white
    border border-emerald-100
    text-emerald-900 placeholder-emerald-500
    focus:outline-none focus:ring-2 focus:ring-emerald-600/30
    transition
  `;

  return (
    <>
      <form
        onSubmit={submit}
        className="
          bg-white rounded-3xl p-6 space-y-5
          border border-emerald-100
          shadow-sm
        "
      >
        <div className="text-lg font-semibold text-emerald-900">
          Schedule a Visit
        </div>

        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={inputClass}
        />

        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className={inputClass}
        />

        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number"
          className={inputClass}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />

        <input
          type="number"
          min="0"
          step="1000"
          value={offeredPrice}
          onChange={(e) => setOfferedPrice(e.target.value)}
          placeholder="Offer price (optional)"
          className={inputClass}
        />

        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Additional message (optional)"
          className={inputClass}
        />

        {status && (
          <div
            className={`
              text-sm font-medium px-4 py-2 rounded-xl
              ${
                status.ok
                  ? 'text-emerald-800 bg-emerald-50'
                  : 'text-red-700 bg-red-100'
              }
            `}
          >
            {status.msg}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="
            w-full py-3 rounded-xl text-sm font-semibold text-white
            bg-emerald-600
            hover:bg-emerald-700
            disabled:opacity-60
            transition
          "
        >
          {loading ? 'Sending…' : 'Request Visit'}
        </button>
      </form>

      <LoginRequiredModal
        open={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
}
