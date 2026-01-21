import React, { useEffect, useState } from "react";
import blogService from "../services/blogService";
import { Link } from "react-router-dom";

export default function HomeBlogSlider() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadBlogs() {
      try {
        const res = await blogService.list({ limit: 8 });
        const items = res?.items || res?.data || res?.blogs || [];
        if (mounted) setBlogs(items?.items || items);
      } catch (e) {
        console.error("Failed to load blogs", e);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadBlogs();
    return () => (mounted = false);
  }, []);

  if (loading || !blogs.length) return null;

  return (
    <section className="bg-[#ecfdf5] py-20   rounded-xl">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        {/* HEADER */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-green-900">
            Recent Articles & News
          </h2>
          <p className="text-sm text-gray-600">
            Insights, updates, and guides on farmland & investments
          </p>
        </div>

        {/* BLOG GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogs.map((blog) => {
            const image =
              blog.image ||
              blog.coverImage ||
              blog.featuredImage ||
              "/placeholder-blog.jpg";

            return (
              <article
                key={blog._id}
                className="rounded-xl bg-white shadow-sm transition hover:shadow-md overflow-hidden"
              >
                <img
                  src={image}
                  alt={blog.title || "Blog"}
                  className="h-44 w-full object-cover"
                />

                <div className="space-y-3 p-5">
                  <p className="text-xs text-gray-500">
                    {blog.category || "Insights"} ·{" "}
                    {blog.createdAt
                      ? new Date(blog.createdAt).toLocaleDateString()
                      : ""}
                  </p>

                  <h3 className="text-sm font-medium leading-snug text-gray-900">
                    {blog.title}
                  </h3>

                  <Link
                    to={`/blogs/${blog._id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline focus:outline-none"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
