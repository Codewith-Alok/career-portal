import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  BriefcaseIcon, 
  SparklesIcon, 
  ChartBarIcon,
  DocumentTextIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  BellIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Bars3Icon,
  XMarkIcon,
  MoonIcon,
  SunIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { 
  HomeIcon as HomeIconSolid,
  BriefcaseIcon as BriefcaseIconSolid,
  SparklesIcon as SparklesIconSolid,
  ChartBarIcon as ChartBarIconSolid,
  DocumentTextIcon as DocumentTextIconSolid,
  UserCircleIcon as UserCircleIconSolid,
  ShieldCheckIcon as ShieldCheckIconSolid
} from '@heroicons/react/24/solid';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New job match: Senior Developer', read: false, time: '5 min ago' },
    { id: 2, text: 'Your resume was viewed', read: false, time: '1 hour ago' },
    { id: 3, text: 'Interview scheduled', read: true, time: '2 hours ago' }
  ]);

  useEffect(() => {
    // Get user from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }
  }, []);

  // Check if user is admin
  const isAdmin = user?.role === 'admin' || user?.roles?.includes('admin');

  // Navigation links with icons
  const navLinks = [
    { 
      to: '/', 
      label: 'Home', 
      icon: <HomeIcon className="w-5 h-5" />,
      activeIcon: <HomeIconSolid className="w-5 h-5" />,
      public: true 
    },
    { 
      to: '/jobs', 
      label: 'Jobs', 
      icon: <BriefcaseIcon className="w-5 h-5" />,
      activeIcon: <BriefcaseIconSolid className="w-5 h-5" />,
      protected: true 
    },
    { 
      to: '/ai', 
      label: 'AI Playground', 
      icon: <SparklesIcon className="w-5 h-5" />,
      activeIcon: <SparklesIconSolid className="w-5 h-5" />,
      protected: true 
    },
    { 
      to: '/dashboard', 
      label: 'Dashboard', 
      icon: <ChartBarIcon className="w-5 h-5" />,
      activeIcon: <ChartBarIconSolid className="w-5 h-5" />,
      protected: true 
    },
    { 
      to: '/resume', 
      label: 'Resume Analyzer', 
      icon: <DocumentTextIcon className="w-5 h-5" />,
      activeIcon: <DocumentTextIconSolid className="w-5 h-5" />,
      protected: true 
    },
    { 
      to: '/profile', 
      label: 'Profile', 
      icon: <UserCircleIcon className="w-5 h-5" />,
      activeIcon: <UserCircleIconSolid className="w-5 h-5" />,
      protected: true 
    },
    ...(isAdmin ? [{
      to: '/admin',
      label: 'Admin',
      icon: <ShieldCheckIcon className="w-5 h-5" />,
      activeIcon: <ShieldCheckIconSolid className="w-5 h-5" />,
      admin: true
    }] : [])
  ];

  // Filter links based on auth
  const filteredLinks = navLinks.filter(link => {
    if (link.public) return true;
    if (link.protected && !user) return false;
    if (link.admin && !isAdmin) return false;
    return true;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_roles');
    setUser(null);
    navigate('/login');
    if (mobileOpen) setMobileOpen(false);
  };

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', newTheme);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Get user initials
  const getUserInitials = () => {
    if (!user?.full_name) return '?';
    return user.full_name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-indigo-600 rounded-lg text-white shadow-lg"
      >
        <Bars3Icon className="w-6 h-6" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ 
          x: mobileOpen ? 0 : collapsed ? -240 : 0,
          width: collapsed ? 80 : 240
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`
          fixed top-0 left-0 h-full z-50
          bg-gradient-to-b from-slate-900 to-indigo-950
          text-white shadow-2xl
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          transition-all duration-300
          border-r border-indigo-500/20
        `}
      >
        {/* Toggle Button (Desktop) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-indigo-600 rounded-full items-center justify-center text-white shadow-lg hover:bg-indigo-700 transition-colors"
        >
          {collapsed ? (
            <ChevronRightIcon className="w-4 h-4" />
          ) : (
            <ChevronLeftIcon className="w-4 h-4" />
          )}
        </button>

        {/* Logo */}
        <div className="p-6 border-b border-indigo-500/20">
          <Link to="/">
            {collapsed ? (
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    SmartCareer
                  </h1>
                  <p className="text-xs text-indigo-300">AI-Powered Platform</p>
                </div>
              </div>
            )}
          </Link>
        </div>

        {/* Search Bar (when expanded) */}
        {!collapsed && (
          <div className="px-4 mt-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 bg-white/5 border border-indigo-500/30 rounded-lg text-sm text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4">
          <div className="space-y-1">
            {filteredLinks.map(link => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl
                    transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                      : 'text-indigo-200 hover:bg-indigo-600/20 hover:text-white'
                    }
                    ${collapsed ? 'justify-center' : ''}
                  `}
                >
                  <span className={isActive ? 'text-white' : 'text-indigo-400 group-hover:text-white'}>
                    {isActive ? link.activeIcon : link.icon}
                  </span>
                  {!collapsed && (
                    <span className="text-sm font-medium flex-1">{link.label}</span>
                  )}
                  {!collapsed && link.label === 'Jobs' && (
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full">
                      12
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-indigo-500/20">
          {user ? (
            <>
              {/* Notifications */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-2
                  ${collapsed ? 'justify-center' : ''}
                  hover:bg-indigo-600/20 transition-colors relative
                `}
              >
                <div className="relative">
                  <BellIcon className="w-5 h-5 text-indigo-400" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {!collapsed && (
                  <>
                    <span className="text-sm text-indigo-200 flex-1 text-left">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </>
                )}
              </button>

              {/* Notifications Panel */}
              <AnimatePresence>
                {showNotifications && !collapsed && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-4 p-3 bg-indigo-900/50 rounded-xl border border-indigo-500/30"
                  >
                    <h4 className="text-xs font-semibold text-indigo-300 mb-2">RECENT</h4>
                    {notifications.slice(0, 3).map(notif => (
                      <div key={notif.id} className="flex items-start gap-2 mb-2 last:mb-0">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${notif.read ? 'bg-slate-500' : 'bg-indigo-400'}`} />
                        <div className="flex-1">
                          <p className="text-xs text-white">{notif.text}</p>
                          <p className="text-xs text-indigo-300">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* User Profile */}
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl
                  hover:bg-indigo-600/20 transition-colors
                  ${collapsed ? 'justify-center' : ''}
                `}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                  {getUserInitials()}
                </div>
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">
                      {user?.full_name || 'User'}
                    </div>
                    <div className="text-xs text-indigo-300 truncate">
                      {user?.email || ''}
                    </div>
                  </div>
                )}
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mt-2
                  ${collapsed ? 'justify-center' : ''}
                  hover:bg-indigo-600/20 transition-colors
                `}
              >
                {darkMode ? (
                  <SunIcon className="w-5 h-5 text-amber-400" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-indigo-400" />
                )}
                {!collapsed && (
                  <span className="text-sm text-indigo-200">
                    {darkMode ? 'Light Mode' : 'Dark Mode'}
                  </span>
                )}
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mt-2
                  ${collapsed ? 'justify-center' : ''}
                  text-red-400 hover:bg-red-500/20 transition-colors
                `}
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                {!collapsed && (
                  <span className="text-sm">Logout</span>
                )}
              </button>
            </>
          ) : (
            // Login/Register for non-authenticated users
            <div className="space-y-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                  bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium
                  ${collapsed ? 'justify-center' : ''}
                `}
              >
                <UserCircleIcon className="w-5 h-5" />
                {!collapsed && <span>Login</span>}
              </Link>
              
              {!collapsed && (
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center px-3 py-2.5 rounded-xl
                    border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/20 transition-colors text-sm"
                >
                  Create Account
                </Link>
              )}
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
}