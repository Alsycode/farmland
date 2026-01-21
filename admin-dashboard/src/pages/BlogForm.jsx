import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import blogService from '../services/blogService';

export default function BlogForm() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(slug);

  /* ================= STATE ================= */

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const [featuredImage, setFeaturedImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');

  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [author, setAuthor] = useState('');
  const [readingTime, setReadingTime] = useState('');

  const [published, setPublished] = useState(false);
  const [publishedAt, setPublishedAt] = useState('');

  /* ================= SEO ================= */

  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('');

  /* ================= UI ================= */

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [blogId, setBlogId] = useState(null);

  /* ================= LOAD (EDIT MODE) ================= */

  useEffect(() => {
    if (!isEdit) return;

    async function loadBlog() {
      try {
        const blog = await blogService.getBySlug(slug);

        setBlogId(blog.data._id);
        setTitle(blog.data.title || '');
        setExcerpt(blog.data.excerpt || '');
        setContent(blog.data.content || '');
        setExistingImage(blog.data.featuredImage || '');

        setCategory(blog.data.category || '');
        setTags(blog.data.tags?.join(', ') || '');
        setAuthor(blog.data.author || '');
        setReadingTime(blog.data.readingTime || '');

        setPublished(Boolean(blog.data.published));
        setPublishedAt(
          blog.data.publishedAt
            ? new Date(blog.data.publishedAt).toISOString().slice(0, 16)
            : ''
        );

        setSeoTitle(blog.data.seoTitle || '');
        setSeoDescription(blog.data.seoDescription || '');
        setCanonicalUrl(blog.data.canonicalUrl || '');
      } catch (err) {
        setError('Failed to load blog');
      }
    }

    loadBlog();
  }, [isEdit, slug]);

  /* ================= SUBMIT ================= */

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append('title', title);
      formData.append('excerpt', excerpt);
      formData.append('content', content);

      formData.append('category', category);
      formData.append('author', author);
      formData.append('readingTime', readingTime);

      formData.append('published', published);
      formData.append(
        'publishedAt',
        published && publishedAt ? new Date(publishedAt).toISOString() : ''
      );

      formData.append('seoTitle', seoTitle);
      formData.append('seoDescription', seoDescription);
      formData.append('canonicalUrl', canonicalUrl);

      tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean)
        .forEach(tag => formData.append('tags[]', tag));

      if (featuredImage) {
        formData.append('featuredImage', featuredImage);
      }

      if (isEdit) {
        await blogService.update(blogId, formData);
      } else {
        await blogService.create(formData);
      }

      navigate('/blogs');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  }

  /* ================= STYLES ================= */

  const card =
    'bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]';
  const inset =
    'bg-[#1e2229] rounded-xl px-4 py-3 text-gray-200 shadow-[inset_4px_4px_8px_#14161a,inset_-4px_-4px_8px_#242a32]';
  const label = 'text-xs text-gray-400 mb-1 block';
  const actionBtn =
    'px-4 py-2 rounded-xl text-sm font-medium transition shadow-[4px_4px_8px_#14161a,-4px_-4px_8px_#242a32]';

  /* ================= RENDER ================= */

  return (
    <div className="text-gray-200 space-y-6">
      <h2 className="text-2xl font-semibold">
        {isEdit ? 'Edit Blog' : 'Create Blog'}
      </h2>

      <form onSubmit={submit} className={`${card} space-y-8`}>

        <div>
          <label className={label}>Title</label>
          <input className={`${inset} w-full`} value={title} onChange={e => setTitle(e.target.value)} />
        </div>

        <div>
          <label className={label}>Excerpt</label>
          <textarea rows={3} className={`${inset} w-full`} value={excerpt} onChange={e => setExcerpt(e.target.value)} />
        </div>

        <div>
          <label className={label}>Content</label>
          <textarea rows={8} className={`${inset} w-full`} value={content} onChange={e => setContent(e.target.value)} />
        </div>

        <div>
          <label className={label}>Featured Image</label>

          {existingImage && !featuredImage && (
            <p className="text-xs text-gray-500 mb-1">
              Current image: {existingImage}
            </p>
          )}

          <input
            type="file"
            accept="image/*"
            className="text-sm text-gray-300"
            onChange={e => setFeaturedImage(e.target.files[0])}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Category</label>
            <input className={`${inset} w-full`} value={category} onChange={e => setCategory(e.target.value)} />
          </div>
          <div>
            <label className={label}>Reading Time</label>
            <input className={`${inset} w-full`} value={readingTime} onChange={e => setReadingTime(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Author</label>
            <input className={`${inset} w-full`} value={author} onChange={e => setAuthor(e.target.value)} />
          </div>
          <div>
            <label className={label}>Tags (comma separated)</label>
            <input className={`${inset} w-full`} value={tags} onChange={e => setTags(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>SEO Title</label>
            <input className={`${inset} w-full`} value={seoTitle} onChange={e => setSeoTitle(e.target.value)} />
          </div>
          <div>
            <label className={label}>Canonical URL</label>
            <input className={`${inset} w-full`} value={canonicalUrl} onChange={e => setCanonicalUrl(e.target.value)} />
          </div>
        </div>

        <div>
          <label className={label}>SEO Description</label>
          <textarea rows={3} className={`${inset} w-full`} value={seoDescription} onChange={e => setSeoDescription(e.target.value)} />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)} />
          <span className="text-sm">Publish</span>
        </div>

        {published && (
          <div>
            <label className={label}>Published At</label>
            <input
              type="datetime-local"
              className={`${inset} w-full`}
              value={publishedAt}
              onChange={e => setPublishedAt(e.target.value)}
            />
          </div>
        )}

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3">
          <button
            type="submit"
            className={`${actionBtn} bg-blue-600 hover:bg-blue-700`}
          >
            {loading ? 'Saving…' : 'Save Blog'}
          </button>

          <button type="button" onClick={() => navigate(-1)} className={actionBtn}>
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}
