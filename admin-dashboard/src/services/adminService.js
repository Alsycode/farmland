// path: src/services/adminService.js
import api from './apiClient';

/**
 * adminService - Client wrappers for admin routes
 * 
 * User Management:
 * - listUsers(params)          => GET /admin/users
 * - getUser(id)                => GET /admin/users/:id
 * - getUserDetails(id)         => GET /admin/users/:id/details
 * - updateUser(id, body)       => PUT /admin/users/:id
 * - deleteUser(id)             => DELETE /admin/users/:id
 * 
 * Builder Management:
 * - listBuilders()             => GET /admin/builders
 * - getBuilder(id)             => GET /admin/builders/:id
 * - createBuilder(data)        => POST /admin/builders
 * - updateBuilder(id, data)    => PATCH /admin/builders/:id
 * - deleteBuilder(id)          => DELETE /admin/builders/:id
 * 
 * Property Management (admin filtered):
 * - listProperties(params)     => GET /admin/properties
 * - getPropertiesByBuilder(builderId) => GET /admin/properties/builder/:builderId
 */
function listBuilders() {
  return api.get('/builders/admin').then(r => r.data);           // ← FIXED HERE
}

function getBuilder(id) {
  return api.get(`/builders/admin/${id}`).then(r => r.data);
}

function createBuilder(data) {
  return api.post('/admin/builders', data).then(r => r.data);
}

function updateBuilder(id, data) {
  return api.patch(`/admin/builders/${id}`, data).then(r => r.data);
}

function deleteBuilder(id) {
  return api.delete(`/admin/builders/${id}`).then(r => r.data);
}

function listUsers(params = {}) {
  return api.get('/admin/users', { params }).then(r => r.data);
}

function getUser(id) {
  return api.get(`/admin/users/${id}`).then(r => r.data);
}

function getUserDetails(id) {
  return api.get(`/admin/users/${id}/details`).then(r => r.data);
}

function updateUser(id, body) {
  return api.put(`/admin/users/${id}`, body).then(r => r.data);
}

function deleteUser(id) {
  return api.delete(`/admin/users/${id}`).then(r => r.data);
}

// ── Builders ────────────────────────────────────────────────────────────────



// ── Properties (Admin filtered) ─────────────────────────────────────────────

function listProperties(params = {}) {
  return api.get('/admin/properties', { params }).then(r => r.data);
}

function getPropertiesByBuilder(builderId, params = {}) {
  return api.get(`/builders/${builderId}/properties`, { params })
    .then(r => r.data);
}


export default {
  // Users
  listUsers,
  getUser,
  getUserDetails,
  updateUser,
  deleteUser,

  // Builders
  listBuilders,
  getBuilder,
  createBuilder,
  updateBuilder,
  deleteBuilder,

  // Properties
  listProperties,
  getPropertiesByBuilder,
};