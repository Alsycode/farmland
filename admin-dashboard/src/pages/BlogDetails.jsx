import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import blogService from '../services/blogService';

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await blogService.getBySlug(slug);
        setBlog(res.data);
      } catch (err) {
        console.error('Failed to load blog', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const card =
    'bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]';

  if (loading) return <div className="text-gray-400">Loading…</div>;
  if (!blog) return <div className="text-red-400">Blog not found</div>;

  return (
    <div className="text-gray-200 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-blue-400"
        >
          ← Back to blogs
        </button>

        <button
          onClick={() => navigate(`/blogs/${blog.slug || blog._id}/edit`)}
          className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-700 shadow"
        >
          Edit Blog
        </button>
      </div>

      {/* BLOG CONTENT */}
      <div className={card}>
        <h1 className="text-2xl font-semibold">{blog.title}</h1>

        <p className="text-gray-400 mt-2">{blog.excerpt}</p>

        <div className="text-xs text-gray-500 mt-3 flex gap-4">
          <span>{blog.author}</span>
          <span>{blog.readingTime}</span>
          <span>
            {blog.published
              ? new Date(blog.publishedAt).toLocaleDateString()
              : 'Draft'}
          </span>
        </div>

        <hr className="border-gray-700 my-6" />

        {/* CONTENT */}
        <div
          className="prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>

      {/* SEO INFO */}
      <div className={`${card} text-sm space-y-2`}>
        <div>
          <span className="text-gray-400">SEO Title:</span> {blog.seoTitle}
        </div>
        <div>
          <span className="text-gray-400">SEO Description:</span>{' '}
          {blog.seoDescription}
        </div>
        <div>
          <span className="text-gray-400">Canonical URL:</span>{' '}
          {blog.canonicalUrl || '—'}
        </div>
      </div>
    </div>
  );
}
