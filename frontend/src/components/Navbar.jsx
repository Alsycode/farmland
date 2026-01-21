// 🌿 Forest / Emerald Navbar — Material + Organic Minimalism
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, Phone, User } from "lucide-react";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (loading) return null;

  const navLink =
    "text-sm font-medium text-white/90 hover:text-white transition";

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* MAIN BAR */}
        <div
          className="
            mt-4 h-16
            flex items-center justify-between
            rounded-2xl px-6
            bg-[#1d533f]
            shadow-lg
          "
        >
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 text-white">
            <div className="text-xl font-semibold tracking-tight">
              MyFarmland
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            <Link className={navLink} to="/">Home</Link>
            <Link className={navLink} to="/search">Search</Link>
            <Link className={navLink} to="/blogs">Blogs</Link>
            <Link className={navLink} to="/contact">Contact</Link>
            <Link className={navLink} to="/terms-and-conditions">
              Terms & Conditions
            </Link>
            <Link className={navLink} to="/about">About us</Link>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            {/* Phone */}
            <div className="flex items-center gap-2 text-white/90 text-sm">
              <Phone size={16} />
              <span>800-555-6789</span>
            </div>

            {/* User */}
            {!user ? (
              <button
                onClick={() => navigate("/login")}
                className="
                  w-9 h-9 rounded-full
                  flex items-center justify-center
                  border border-white/30
                  text-white
                  hover:bg-white/10
                "
              >
                <User size={16} />
              </button>
            ) : (
              <button
                onClick={() => navigate("/dashboard")}
                className="
                  w-9 h-9 rounded-full overflow-hidden
                  border border-white/30
                "
              >
                <img
                  src="/useravatar.webp"
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </button>
            )}

            {/* CTA */}
            <Link
              to="/search"
              className="
                ml-2 px-4 py-2 rounded-full
                border border-white
                text-sm font-medium text-white
                hover:bg-white hover:text-[#1d533f]
                transition
              "
            >
              Explore
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="
              md:hidden w-9 h-9 rounded-full
              flex items-center justify-center
              border border-white/30
              text-white
            "
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div
            className="
              mt-3 rounded-2xl p-5
              bg-[#1d533f]
              shadow-lg
              md:hidden
            "
          >
            <nav className="space-y-4">
              <Link onClick={() => setOpen(false)} className={navLink} to="/">Home</Link>
              <Link onClick={() => setOpen(false)} className={navLink} to="/search">Search</Link>
              <Link onClick={() => setOpen(false)} className={navLink} to="/blogs">Blogs</Link>
              <Link onClick={() => setOpen(false)} className={navLink} to="/contact">Contact</Link>
              <Link
                onClick={() => setOpen(false)}
                className={navLink}
                to="/terms-and-conditions"
              >
                Terms & Conditions
              </Link>
              <Link onClick={() => setOpen(false)} className={navLink} to="/about">
                About us
              </Link>
            </nav>

            <div className="mt-6 space-y-3">
              {!user ? (
                <button
                  onClick={() => {
                    setOpen(false);
                    navigate("/login");
                  }}
                  className="
                    w-full rounded-xl px-4 py-2
                    border border-white/40
                    text-white
                  "
                >
                  Login
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/dashboard");
                    }}
                    className="
                      w-full rounded-xl px-4 py-2
                      border border-white/40
                      text-white
                    "
                  >
                    Dashboard
                  </button>

                  <button
                    onClick={() => {
                      setOpen(false);
                      logout();
                    }}
                    className="
                      w-full rounded-xl px-4 py-2
                      border border-white/40
                      text-white
                    "
                  >
                    Logout
                  </button>
                </>
              )}

              <Link
                onClick={() => setOpen(false)}
                to="/search"
                className="
                  block text-center rounded-xl px-4 py-2
                  bg-white text-[#1d533f] font-medium
                "
              >
                Explore
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
