import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (error) {
      setErr(error?.error || error?.message || "Login failed");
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
          {/* <div
            className="
              w-14 h-14 mx-auto mb-4 rounded-full
              flex items-center justify-center
              bg-[#eef2df]
              shadow-[inset_3px_3px_6px_rgba(163,175,147,0.55)]
            "
          >
            🌿
          </div> */}

          <h2 className="text-2xl font-semibold text-[#2f3a2f]">
            Welcome back
          </h2>
          <p className="text-sm text-[#6b7a5e] mt-1">
            Sign in to continue
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="mt-6 space-y-4">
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
            placeholder="Password"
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
            {loading ? "Signing in…" : "Sign in"}
          </button>
          {/* SIGNUP LINK */}
<div className="mt-4 text-center text-sm text-[#6b7a5e]">
  Don’t have an account?{" "}
  <span
    onClick={() => navigate("/register", { state: { from } })}
    className="text-[#5a6f4d] font-medium cursor-pointer hover:underline"
  >
    Sign up
  </span>
</div>

        </form>

        {/* FOOTER */}
        <div className="mt-6 text-center text-xs text-[#6b7a5e]">
          Secure access · Verified users only
        </div>
      </div>
    </section>
  );
}
