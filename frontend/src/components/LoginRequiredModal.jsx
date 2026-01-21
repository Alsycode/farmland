import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginRequiredModal({ open, onClose }) {
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="
          bg-[#eef2df] rounded-3xl p-6 w-full max-w-sm
          shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
        "
      >
        <h3 className="text-lg font-semibold text-[#2f3a2f]">
          Login Required
        </h3>

        <p className="text-sm text-[#3f4f3f] mt-2">
          Please login to request a property visit.
        </p>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => navigate('/login')}
            className="
              flex-1 py-3 rounded-xl text-sm font-semibold text-white
              bg-[#5a6f4d]
              hover:opacity-90 transition
            "
          >
            Login
          </button>

          <button
            onClick={onClose}
            className="
              flex-1 py-3 rounded-xl text-sm font-medium text-[#3f4f3f]
              bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
              hover:shadow-[4px_4px_10px_rgba(163,175,147,0.5)]
              transition-shadow
            "
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
