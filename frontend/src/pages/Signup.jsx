import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/apiClient";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from || "/dashboard";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      // Register
      await api.post("/auth/register", {
        name,
        email,
        password,
        role: "user", // always user from public signup
      });

      // Auto-login after signup
      await login(email, password);

      navigate(from, { replace: true });
    } catch (error) {
      setErr(
        error?.response?.data?.error ||
        error?.response?.data?.errors?.[0]?.msg ||
        "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass = `
    w-full px-4 py-3 rounded-xl text-sm
    bg-[#eef2df] text-[#2f3a2f] placeholder-[#6b7a5e]
    shadow-[inset_3px_3px_6px_rgba(163,175,147,0.55)]
    focus:outline-none
  `;

  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-[#eef2df] px-4">
      <div
        className="
          w-full max-w-md
          bg-[#eef2df]
          rounded-3xl p-8
          shadow-[8px_8px_18px_rgba(163,175,147,0.6)]
        "
      >
        {/* HEADER */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-[#2f3a2f]">
            Create account
          </h2>
          <p className="text-sm text-[#6b7a5e] mt-1">
            Sign up to request visits and shortlist properties
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={inputClass}
          />

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />

          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={inputClass}
          />

          {err && (
            <div className="text-sm text-red-600 text-center">
              {err}
            </div>
          )}

          <button
            disabled={loading}
            className="
              w-full py-3 rounded-xl text-sm font-semibold text-white
              bg-[#5a6f4d]
              shadow-[6px_6px_14px_rgba(90,111,77,0.45)]
              hover:scale-[0.99] transition
              disabled:opacity-60
            "
          >
            {loading ? "Creating account…" : "Sign up"}
          </button>
        </form>

        {/* FOOTER */}
        <div className="mt-6 text-center text-xs text-[#6b7a5e]">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login", { state: { from } })}
            className="text-[#5a6f4d] font-medium cursor-pointer hover:underline"
          >
            Sign in
          </span>
        </div>
      </div>
    </section>
  );
}
