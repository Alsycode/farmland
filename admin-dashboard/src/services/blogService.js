// path: src/services/blogService.js

import api from './apiClient'; // This uses your existing apiClient with refresh logic

const BLOG_BASE = '/blogs';
const ADMIN_BLOG_BASE = '/blogs/admin';

const blogService = {
  /**
   * Fetch all published blogs (for the blog list page)
   */
  getAll: async (params = {}) => {
    const response = await api.get(BLOG_BASE, { params });
    return response.data; // Adjust if your API wraps in { data: ..., message: ... }
  },

  /**
   * Fetch a single blog by its slug
   */
  getBySlug: async (slug) => {
    const response = await api.get(`${BLOG_BASE}/${slug}`);
    return response.data;
  },

  /**
   * Create a new blog (admin only)
   */
  create: async (blogData) => {
    const response = await api.post(ADMIN_BLOG_BASE, blogData);
    return response.data;
  },

    /**
   * Update blog (by ID)
   * PUT /api/blogs/admin/:id
   */
  update: async (id, payload) => {
    const res = await api.put(`${ADMIN_BLOG_BASE}/${id}`, payload);
    return res.data.data;
  },

  /**
   * Delete blog (by ID)
   * DELETE /api/blogs/admin/:id
   */
  remove: async (id) => {
    const res = await api.delete(`${ADMIN_BLOG_BASE}/${id}`);
    return res.data.data;
  },
};

export default blogService;