// path: src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

// Assuming you have an Icon component (e.g. from lucide-react, heroicons, etc.)
// If not, you can replace with simple text or install lucide-react
import { 
  Home, 
  Building, 
  Users, 
  DollarSign, 
  BarChart3, 
  MessageSquare, 
  Heart, 
  Calendar, 
  FileText,
  Settings
} from 'lucide-react'; // ← install: npm install lucide-react

const menuItems = [
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: Home
  },
  {
    label: 'Properties',
    icon: Building,
    subItems: [
      { path: '/properties', label: 'All Properties' },
      { path: '/properties/pending', label: 'Pending Approval' },
      // You can add more later, e.g. '/properties/featured'
    ]
  },
  {
    label: 'Builders',
    icon: Users,
    subItems: [
      { path: '/builders', label: 'All Builders' },
      { path: '/builders/pending', label: 'Pending Verification' },
    ]
  },
  {
    path: '/packages',
    label: 'Packages & Revenue',
    icon: DollarSign
  },
  {
    path: '/analytics',
    label: 'Analytics',
    icon: BarChart3
  },
  {
    path: '/messages',
    label: 'Messages',
    icon: MessageSquare
  },
  {
    path: '/favorites',
    label: 'Favorites',
    icon: Heart
  },
  {
    path: '/bookings',
    label: 'Bookings',
    icon: Calendar
  },
  {
    label: 'Content',
    icon: FileText,
    subItems: [
      { path: '/blogs', label: 'Blog Posts' },
      // { path: '/pages', label: 'Static Pages' }, // optional
    ]
  },

];

function Sidebar({ onLinkClick }) {
  return (
    <div className="w-64 h-screen bg-[#1e2229] border-r border-gray-800 flex flex-col overflow-y-auto">
      {/* Logo / Brand */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          Farmland Admin
        </h1>
        <p className="text-xs text-gray-400 mt-1">Management Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        {menuItems.map((item) => (
          <div key={item.label || item.path} className="mb-2">
            {/* Section Header (for groups with subitems) */}
            {item.subItems ? (
              <>
                <div className="flex items-center px-4 py-2 text-gray-400 text-xs uppercase tracking-wider font-semibold">
                  {item.icon && <item.icon size={16} className="mr-2" />}
                  {item.label}
                </div>

                <div className="space-y-1">
                  {item.subItems.map((sub) => (
                    <NavLink
                      key={sub.path}
                      to={sub.path}
                      className={({ isActive }) =>
                        `flex items-center px-6 py-2.5 text-sm rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#2a323c] text-white font-medium'
                            : 'text-gray-300 hover:bg-[#242a32] hover:text-gray-100'
                        }`
                      }
                      onClick={onLinkClick}
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              </>
            ) : (
              /* Regular top-level item */
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#2a323c] text-white font-medium'
                      : 'text-gray-300 hover:bg-[#242a32] hover:text-gray-100'
                  }`
                }
                onClick={onLinkClick}
              >
                {item.icon && <item.icon size={18} className="mr-3" />}
                {item.label}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* Footer / User info (optional) */}
      <div className="p-4 border-t border-gray-800 mt-auto">
        <div className="text-xs text-gray-400">
          © {new Date().getFullYear()} Farmland Platform
        </div>
      </div>
    </div>
  );
}

export default Sidebar;