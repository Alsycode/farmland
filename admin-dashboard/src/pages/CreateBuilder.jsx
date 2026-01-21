import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminService from "../services/adminService";

export default function CreateBuilder() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
    contactPerson: "",
    phone: "",
    whatsapp: "",
    website: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /* ================= STYLES (SAME AS PROPERTY FORM) ================= */
  const card =
    "bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]";
  const inset =
    "bg-[#1e2229] rounded-xl px-4 py-3 text-gray-200 shadow-[inset_4px_4px_8px_#14161a,inset_-4px_-4px_8px_#242a32]";
  const labelStyle = "text-xs text-gray-400 mb-1 block";
  const actionBtn =
    "px-4 py-2 rounded-xl text-sm font-medium transition shadow-[4px_4px_8px_#14161a,-4px_-4px_8px_#242a32]";

  /* ================= HANDLERS ================= */
  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await adminService.createBuilder(form);
      navigate("/builders");
    } catch (err) {
      console.error(err);
      setError("Failed to create builder");
    } finally {
      setLoading(false);
    }
  }

  /* ================= RENDER ================= */
  return (
    <div className="text-gray-200 space-y-6">
      <h2 className="text-2xl font-semibold">Create Builder</h2>

      <form onSubmit={submit} className={card + " space-y-8"}>
        {/* USER DETAILS */}
        <div>
          <h3 className="text-lg font-medium mb-4">User Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inset + " w-full"}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={inset + " w-full"}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>Temporary Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={inset + " w-full"}
                required
              />
            </div>
          </div>
        </div>

        {/* BUILDER DETAILS */}
        <div>
          <h3 className="text-lg font-medium mb-4">Builder Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Company Name</label>
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                className={inset + " w-full"}
              />
            </div>

            <div>
              <label className={labelStyle}>Contact Person</label>
              <input
                name="contactPerson"
                value={form.contactPerson}
                onChange={handleChange}
                className={inset + " w-full"}
              />
            </div>

            <div>
              <label className={labelStyle}>Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={inset + " w-full"}
              />
            </div>

            <div>
              <label className={labelStyle}>WhatsApp</label>
              <input
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                className={inset + " w-full"}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelStyle}>Website</label>
              <input
                name="website"
                value={form.website}
                onChange={handleChange}
                className={inset + " w-full"}
              />
            </div>
          </div>
        </div>

        {/* ERROR */}
        {error && <div className="text-red-400 text-sm">{error}</div>}

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            disabled={loading}
            className={actionBtn + " bg-blue-600 hover:bg-blue-700"}
          >
            {loading ? "Creating…" : "Create Builder"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className={actionBtn}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
