// src/components/SearchForm.jsx
import React, { useState } from "react";

export default function SearchForm({ initialQuery = "", onSearch }) {
  const [value, setValue] = useState(initialQuery);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch?.(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
        flex w-full max-w-xl items-center gap-3
      "
    >
      {/* INPUT — forest green material card */}
      <div
        className="
          flex-1
          rounded-2xl
          bg-white
          px-5 py-3
          border border-[#1d533f]/20
          shadow-sm
          focus-within:ring-2
          focus-within:ring-[#1d533f]/30
          transition
        "
      >
        <input
          type="text"
          placeholder="Search by location, title, or keyword"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="
            w-full
            bg-transparent
            outline-none
            text-sm
            text-gray-800
            placeholder:text-gray-400
          "
        />
      </div>

      {/* CTA — matches navbar / footer accent */}
      <button
        type="submit"
        className="
          shrink-0
          rounded-2xl
          bg-[#1d533f]
          px-6 py-3
          text-sm font-medium
          text-white
          shadow-sm
          hover:bg-[#174332]
          focus:outline-none
          focus:ring-2
          focus:ring-[#1d533f]/40
          transition
        "
      >
        Search
      </button>
    </form>
  );
}
