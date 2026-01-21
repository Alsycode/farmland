import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import blogService from '../services/blogService';

export default function BlogList() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await blogService.getAll({ page: 1, limit: 50 });
        setItems(res.data.items || []);
      } catch (err) {
        console.error('Failed to load blogs', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const card =
    'bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]';

  if (loading) return <div className="text-gray-400">Loading…</div>;

  return (
    <div className="text-gray-200 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Blogs</h2>

        <button
          onClick={() => navigate('/blogs/new')}
          className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-700 shadow"
        >
          + Create Blog
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {items.length ? (
          items.map(blog => (
            <div
              key={blog._id}
              className={`${card} cursor-pointer hover:ring-1 hover:ring-blue-500/30`}
              onClick={() => navigate(`/blogs/${blog.slug || blog._id}`)}
            >
              <h3 className="text-lg font-medium">{blog.title}</h3>

              <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                {blog.excerpt}
              </p>

              <div className="flex justify-between text-xs text-gray-500 mt-3">
                <span>{blog.category}</span>
                <span>
                  {blog.published
                    ? new Date(blog.publishedAt).toLocaleDateString()
                    : 'Draft'}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-500">No blogs found</div>
        )}
      </div>
    </div>
  );
}
