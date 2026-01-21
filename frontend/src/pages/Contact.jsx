import React, { useState } from 'react';
import messageService from '../services/contactService';
import { Phone, Mail, Clock, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await messageService.send({
        fromEmail: email,
        name,
        subject,
        content,
      });
console.log("resssssss",res);
      if (res && (res.data.success || res.data.message)) {
        setStatus({ ok: true, msg: 'Message sent — we will respond shortly.' });
        setEmail('');
        setName('');
        setSubject('');
        setContent('');
      } else {
        setStatus({ ok: false, msg: res?.error || 'Failed to send message' });
      }
    } catch (err) {
      setStatus({
        ok: false,
        msg: err?.response?.data?.error || err.message || 'Failed to send',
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
    focus:outline-none focus:ring-2 focus:ring-emerald-600/20
  `;

  return (
    <section className="bg-emerald-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
            grid grid-cols-1 lg:grid-cols-2 gap-14
            bg-white rounded-3xl p-8 md:p-12
            border border-emerald-100
            shadow-sm hover:shadow-md transition
          "
        >

          {/* ================= LEFT : FORM ================= */}
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-emerald-700">
              Contact
            </span>

            <h2 className="mt-2 text-2xl font-semibold text-emerald-900">
              Get in touch with us
            </h2>

            <p className="text-sm text-emerald-700/80 mt-3 max-w-md">
              Share a few details and our team will get back to you shortly.
              We aim to keep communication calm, clear, and personal.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-5">

              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className={inputClass}
              />

              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className={inputClass}
              />

              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className={inputClass}
              />

              <textarea
                rows="4"
                placeholder="How can we help you?"
                value={content}
                onChange={e => setContent(e.target.value)}
                required
                className={inputClass}
              />

              <label className="flex items-start gap-2 text-xs text-emerald-700">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-emerald-700"
                />
                I agree to my data being processed to respond to this enquiry.
              </label>

              {status && (
                <div
                  className={`text-sm ${
                    status.ok ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {status.msg}
                </div>
              )}

              <button
                disabled={loading}
                className="
                  w-full py-3 rounded-xl text-sm font-semibold text-white
                  bg-emerald-700 hover:bg-emerald-800
                  shadow-sm
                  disabled:opacity-60
                  transition
                "
              >
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* ================= RIGHT : INFO ================= */}
          <div className="flex flex-col justify-between space-y-10">

            <div>
              <h3 className="text-lg font-semibold text-emerald-900">
                Prefer a direct approach?
              </h3>

              <div className="mt-5 space-y-4 text-sm text-emerald-700">
                <div className="flex items-center gap-3">
                  <Phone size={16} />
                  <span>+46 00 00 00 10</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={16} />
                  <span>contact@mail.com</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock size={16} />
                  <span>Monday – Friday, 08:00–17:00</span>
                </div>
              </div>
            </div>

            {/* MAP CARD */}
            <div className="relative rounded-2xl overflow-hidden bg-emerald-100 h-64 border border-emerald-100">
              <div className="absolute inset-0 bg-[url('/map.webp')] bg-cover bg-center opacity-30" />

              <div
                className="
                  absolute bottom-5 left-5
                  bg-white rounded-xl p-4
                  border border-emerald-100
                  shadow-sm
                  max-w-[260px]
                "
              >
                <h4 className="font-semibold text-emerald-900 text-sm">
                  Visit our office
                </h4>

                <div className="flex items-start gap-2 mt-2 text-xs text-emerald-700">
                  <MapPin size={14} />
                  <span>Brunnsparken, 123 43, Göteborg</span>
                </div>

                <button
                  className="
                    mt-4 flex items-center gap-2
                    text-xs font-medium text-emerald-800
                    border border-emerald-200
                    rounded-full px-4 py-1.5
                    hover:bg-emerald-50
                    transition
                  "
                >
                  Get Directions
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
