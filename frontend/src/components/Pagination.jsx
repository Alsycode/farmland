// src/components/Pagination.jsx
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  current = 2,
  total = 20,
  onChange,
}) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav
      className="flex items-center justify-center gap-2 pt-16"
      aria-label="Pagination"
    >
      {/* PREV */}
      <button
        onClick={() => onChange?.(Math.max(current - 1, 1))}
        className="
          h-10 w-10 rounded-full
          flex items-center justify-center
          border border-gray-200
          text-gray-600
          hover:bg-gray-100
          transition
        "
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {/* PAGE NUMBERS */}
      {pages.slice(0, 5).map((page) => (
        <button
          key={page}
          onClick={() => onChange?.(page)}
          className={`
            h-10 w-10 rounded-full
            text-sm font-medium
            transition
            ${
              page === current
                ? "bg-[#1d533f] text-white shadow-md"
                : "text-gray-700 hover:bg-gray-100"
            }
          `}
          aria-current={page === current ? "page" : undefined}
        >
          {page}
        </button>
      ))}

      {/* ELLIPSIS */}
      {total > 5 && (
        <span className="px-2 text-gray-400">…</span>
      )}

      {/* LAST */}
      <button
        onClick={() => onChange?.(total)}
        className="
          h-10 w-10 rounded-full
          text-sm font-medium
          text-gray-700
          hover:bg-gray-100
        "
      >
        {total}
      </button>

      {/* NEXT */}
      <button
        onClick={() => onChange?.(Math.min(current + 1, total))}
        className="
          h-10 w-10 rounded-full
          flex items-center justify-center
          border border-gray-200
          text-gray-600
          hover:bg-gray-100
          transition
        "
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
