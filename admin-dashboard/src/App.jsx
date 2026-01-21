// path: src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import PropertyForm from './pages/PropertyForm'; // or './components/PropertyForm' depending on your structure
import Bookings from './pages/Bookings';
import Favorites from './pages/Favorites';
import Messages from './pages/Messages';
import Users from './pages/Users';
import Analytics from './pages/Analytics';
import UserDetails from './pages/UserDetails';
import BlogList from './pages/BlogList';
import BlogDetails from './pages/BlogDetails';
import BlogForm from './pages/BlogForm';
import NotFound from './pages/NotFound';
// ── NEW: Packages ────────────────────────────────────────────────
import PackageList from './pages/PackageList';
import PackageDetail from './pages/PackageDetail';

// ── NEW IMPORTS for Builders ────────────────────────────────────────────────
import BuildersList from './pages/BuildersList';
import BuilderDetail from './pages/BuilderDetail';

import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './components/RoleGuard';
import CreateBuilder from './pages/CreateBuilder';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="properties" element={<Properties />} />

        {/* Property Routes */}
        <Route
          path="properties/new"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <PropertyForm />
            </RoleGuard>
          }
        />
        <Route path="properties/:id" element={<PropertyDetail />} />
        <Route
          path="properties/:id/edit"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <PropertyForm />
            </RoleGuard>
          }
        />
{/* ── Packages Routes ─────────────────────────────────────────── */}
<Route
  path="packages"
  element={
    <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
      <PackageList />
    </RoleGuard>
  }
/>

<Route
  path="packages/new"
  element={
    <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
      <PackageDetail />
    </RoleGuard>
  }
/>

<Route
  path="packages/:id"
  element={
    <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
      <PackageDetail />
    </RoleGuard>
  }
/>

        {/* ── NEW: Builders Routes ────────────────────────────────────────────── */}
        <Route
          path="builders"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BuildersList />
            </RoleGuard>
          }
        />
         <Route
          path="builders/new"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <CreateBuilder />
            </RoleGuard>
          }
        />

        <Route
          path="builders/:id"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BuilderDetail />
            </RoleGuard>
          }
        />

        {/* Blog Routes (cleaned up - removed duplicates) */}
        <Route
          path="blogs"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BlogList />
            </RoleGuard>
          }
        />
        <Route
          path="blogs/new"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BlogForm />
            </RoleGuard>
          }
        />
        <Route
          path="blogs/:slug"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BlogDetails />
            </RoleGuard>
          }
        />

        
        <Route
          path="blogs/:slug/edit"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <BlogForm />
            </RoleGuard>
          }
        />

        <Route path="bookings" element={<Bookings />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="messages" element={<Messages />} />

        {/* Admin & Manager Routes */}
        <Route
          path="admin/users"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <Users />
            </RoleGuard>
          }
        />
        <Route
          path="admin/users/:id"
          element={
            <RoleGuard roles={['admin']} fallback={<Navigate to="/dashboard" replace />}>
              <UserDetails />
            </RoleGuard>
          }
        />

        <Route
          path="analytics"
          element={
            <RoleGuard roles={['manager', 'admin']} fallback={<Navigate to="/dashboard" replace />}>
              <Analytics />
            </RoleGuard>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}