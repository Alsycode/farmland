import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import packageService from '../services/packageService';

export default function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isCreate = !id;

  const [loading, setLoading] = useState(!isCreate);
  const [isEditing, setIsEditing] = useState(isCreate);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 0,
    durationDays: 30,
    isActive: true,
    limits: { maxImages: 3 },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    visibility: {
      priorityRank: 0,
      showOnHomepage: false,
      featured: false
    }
  });

  /* ================= LOAD PACKAGE ================= */
  useEffect(() => {
    if (isCreate) return;

    async function load() {
      try {
        const res = await packageService.get(id);
        setForm(res.package);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id, isCreate]);

  /* ================= HANDLERS ================= */
  function update(path, value) {
    setForm(prev => {
      const copy = structuredClone(prev);
      let obj = copy;
      const keys = path.split('.');
      keys.slice(0, -1).forEach(k => (obj = obj[k]));
      obj[keys.at(-1)] = value;
      return copy;
    });
  }

  async function save() {
    if (isCreate) {
      await packageService.create(form);
    } else {
      await packageService.update(id, form);
    }
    navigate('/packages');
  }

  if (loading) return <div className="py-20 text-center">Loading…</div>;

  /* ================= STYLES ================= */
  const card = "bg-[#1e2229] rounded-2xl p-6 space-y-6";
  const label = "text-xs text-gray-400";
  const input = "bg-[#181b20] rounded-xl px-4 py-3 w-full";
  const checkbox = "flex items-center gap-2 text-sm";

  return (
    <div className="max-w-3xl space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {isCreate ? 'Create Package' : form.name}
        </h1>

        {!isCreate && (
          <div className="flex gap-3">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-600 rounded-xl"
              >
                Edit
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-600 rounded-xl"
              >
                Cancel
              </button>
            )}
          </div>
        )}
      </div>

      <div className={card}>
        {/* NAME */}
        <div>
          <label className={label}>Name</label>
          <input
            disabled={!isEditing}
            value={form.name}
            onChange={e => update('name', e.target.value)}
            className={input}
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className={label}>Description</label>
          <textarea
            disabled={!isEditing}
            value={form.description}
            onChange={e => update('description', e.target.value)}
            className={input}
          />
        </div>

        {/* PRICE + DURATION */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Price</label>
            <input
              disabled={!isEditing}
              type="number"
              value={form.price}
              onChange={e => update('price', Number(e.target.value))}
              className={input}
            />
          </div>

          <div>
            <label className={label}>Duration (days)</label>
            <input
              disabled={!isEditing}
              type="number"
              value={form.durationDays}
              onChange={e => update('durationDays', Number(e.target.value))}
              className={input}
            />
          </div>
        </div>

        {/* LIMITS */}
        <div>
          <label className={label}>Max Images</label>
          <input
            disabled={!isEditing}
            type="number"
            value={form.limits.maxImages}
            onChange={e => update('limits.maxImages', Number(e.target.value))}
            className={input}
          />
        </div>

        {/* PERMISSIONS */}
        <div className="grid grid-cols-3 gap-4">
          {['showVideo', 'showContact', 'showExactLocation'].map(k => (
            <label key={k} className={checkbox}>
              <input
                type="checkbox"
                disabled={!isEditing}
                checked={form.permissions[k]}
                onChange={e => update(`permissions.${k}`, e.target.checked)}
              />
              {k}
            </label>
          ))}
        </div>

        {/* VISIBILITY */}
        <div className="grid grid-cols-3 gap-4">
          <label className={checkbox}>
            <input
              type="checkbox"
              disabled={!isEditing}
              checked={form.visibility.showOnHomepage}
              onChange={e =>
                update('visibility.showOnHomepage', e.target.checked)
              }
            />
            Homepage
          </label>

          <label className={checkbox}>
            <input
              type="checkbox"
              disabled={!isEditing}
              checked={form.visibility.featured}
              onChange={e =>
                update('visibility.featured', e.target.checked)
              }
            />
            Featured
          </label>

          <div>
            <label className={label}>Priority Rank</label>
            <input
              disabled={!isEditing}
              type="number"
              value={form.visibility.priorityRank}
              onChange={e =>
                update('visibility.priorityRank', Number(e.target.value))
              }
              className={input}
            />
          </div>
        </div>

        {/* SAVE */}
        {isEditing && (
          <button
            onClick={save}
            className="px-4 py-2 bg-green-600 rounded-xl"
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
}
