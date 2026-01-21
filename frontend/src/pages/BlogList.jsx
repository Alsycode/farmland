// src/pages/BlogList.jsx
import React, { useEffect, useState } from "react";
import blogService from "../services/blogService";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import Pagination from "../components/Pagination";
import Breadcrumbs from "../components/Breadcrumbs";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(2); // UI-only pagination state

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        const res = await blogService.list({ limit: 10 });
        const items = res.data?.items || res.data || res.blogs || [];
        if (mounted) setPosts(items);
      } catch (err) {
        if (mounted)
          setError(
            err?.response?.data?.error ||
              err.message ||
              "Failed to load blogs"
          );
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  if (error)
    return (
      <div className="text-red-600 text-center py-10">
        {error}
      </div>
    );

  return (
    <section className="bg-emerald-50 min-h-screen">
      {/* ================= PAGE HEADER ================= */}
     {/* ================= PAGE HEADER ================= */}
<header
  className="
    pt-24
    pb-14
    
     border-emerald-100
  "
>
  <div className="max-w-7xl mx-auto px-6">

    {/* Breadcrumbs */}
    <Breadcrumbs />

    {/* Title */}
    <div className="mt-6 max-w-3xl">
      <h1 className="text-3xl sm:text-4xl font-semibold text-emerald-900">
        Blog & Insights
      </h1>

      <p className="mt-3 text-sm text-emerald-700/80 leading-relaxed">
        News, guides, and insights on farmland investment,
        rural properties, and real estate trends.
      </p>
    </div>

  </div>
</header>


      {/* ================= MAIN LAYOUT ================= */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
        {/* ================= BLOG LIST ================= */}
        <div className="lg:col-span-8 space-y-10">
          {loading &&
            Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-3xl bg-gray-100 animate-pulse"
                />
              ))}

          {!loading &&
            posts.map(post => (
              <article
                key={post._id}
                className="
                  bg-white rounded-3xl
                  border border-gray-100
                  shadow-sm
                  overflow-hidden
                  grid grid-cols-1 md:grid-cols-5
                "
              >
                {/* IMAGE */}
                <div className="md:col-span-2 h-64 md:h-full">
                  <img
                    src={post.coverImage || "/Farmland-Ownership.jpg"}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="md:col-span-3 p-8 flex flex-col justify-between">
                  <div>
                    <div className="text-sm text-gray-500 mb-2">
                      {post.category || "Tips & Tricks"} ·{" "}
                      {new Date(
                        post.publishedAt || post.createdAt
                      ).toLocaleDateString()}
                    </div>

                    <h2
                      className="
                        text-2xl
                        leading-snug
                        mb-4
                        text-gray-900
                        font-bold
                      "
                      style={{ fontFamily: "'New Gothic SB VI Bold', sans-serif" }}
                    >
                      <Link
                        to={`/blogs/${post._id}`}
                        className="hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-gray-600 leading-relaxed line-clamp-3">
                      {post.excerpt ||
                        post.content
                          ?.replace(/<[^>]+>/g, "")
                          .slice(0, 180) + "..."}
                    </p>
                  </div>

                  <Link
                    to={`/blogs/${post._id}`}
                    className="
                      mt-6 inline-flex items-center gap-2
                      text-sm font-medium
                      text-[#1d533f]
                      hover:underline
                    "
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}

          {/* ================= PAGINATION ================= */}
          {!loading && posts.length > 0 && (
            <Pagination
              current={page}
              total={20}
              onChange={setPage}
            />
          )}
        </div>

        {/* ================= SIDEBAR ================= */}
        <aside className="lg:col-span-4 space-y-10">
          {/* SEARCH */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="
                  w-full px-4 py-3 pr-10
                  rounded-xl text-sm
                  border border-gray-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#1d533f]/30
                "
              />
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          {/* CATEGORIES */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              {["Apartment", "Office", "Single Family", "Shop", "Villa"].map(
                cat => (
                  <li key={cat} className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-[#1d533f] rounded-full" />
                    {cat}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* TAGS */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Popular Tags
            </h3>

            <div className="flex flex-wrap gap-3">
              {["Real Estate", "Business", "Construction", "Luxury", "House"].map(
                tag => (
                  <span
                    key={tag}
                    className="
                      px-4 py-2 rounded-full text-sm
                      bg-gray-100 text-gray-800
                    "
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
