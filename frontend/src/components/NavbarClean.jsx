import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  BriefcaseIcon, 
  SparklesIcon, 
  ChartBarIcon,
  DocumentTextIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  BellIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
  Cog6ToothIcon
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

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Get user from localStorage
    const token = localStorage.getItem('token') || localStorage.getItem('access_token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        console.error('Error parsing user:', e);
      }
    }

    // Handle scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Mock notifications
    setNotifications([
      { id: 1, text: 'New job match: Senior Developer', read: false, time: '5m ago' },
      { id: 2, text: 'Your resume was viewed', read: false, time: '1h ago' },
      { id: 3, text: 'Interview scheduled', read: true, time: '2h ago' }
    ]);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    setShowNotifications(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_roles');
    setUser(null);
    navigate('/login');
  };

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', newTheme);
  };

  const getInitials = () => {
    if (!user?.full_name) return '?';
    return user.full_name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const isActive = (path) => location.pathname === path;
  const isAdmin = user?.role === 'admin' || user?.roles?.includes('admin');

  const navLinks = [
    { path: '/', label: 'Home', icon: HomeIcon, activeIcon: HomeIconSolid },
    { path: '/jobs', label: 'Jobs', icon: BriefcaseIcon, activeIcon: BriefcaseIconSolid, protected: true },
    { path: '/ai', label: 'AI Playground', icon: SparklesIcon, activeIcon: SparklesIconSolid, protected: true },
    { path: '/dashboard', label: 'Dashboard', icon: ChartBarIcon, activeIcon: ChartBarIconSolid, protected: true },
    { path: '/resume', label: 'Resume Analyzer', icon: DocumentTextIcon, activeIcon: DocumentTextIconSolid, protected: true },
    { path: '/profile', label: 'Profile', icon: UserCircleIcon, activeIcon: UserCircleIconSolid, protected: true },
    ...(isAdmin ? [{ path: '/admin', label: 'Admin', icon: ShieldCheckIcon, activeIcon: ShieldCheckIconSolid, protected: true }] : [])
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled 
            ? 'bg-slate-900/95 backdrop-blur-lg shadow-xl border-b border-indigo-500/20' 
            : 'bg-gradient-to-b from-slate-900/80 to-transparent backdrop-blur-sm'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
              >
                <SparklesIcon className="w-6 h-6 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  SmartCareer
                </span>
                <span className="text-xs text-indigo-300 block -mt-1">AI-Powered Platform</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                if (link.protected && !user) return null;
                
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`
                      relative px-4 py-2 rounded-xl text-sm font-medium
                      transition-all duration-200 group
                      ${active 
                        ? 'text-white' 
                        : 'text-indigo-200 hover:text-white hover:bg-indigo-600/20'
                      }
                    `}
                  >
                    <span className="flex items-center gap-2">
                      {active ? (
                        <link.activeIcon className="w-4 h-4" />
                      ) : (
                        <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      )}
                      {link.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl -z-10"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              
              {/* Search Bar (Desktop) */}
              <div className="hidden lg:block relative">
                <motion.div
                  animate={{ width: searchFocused ? 300 : 200 }}
                  className="relative"
                >
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className="w-full pl-9 pr-4 py-2 bg-white/5 border border-indigo-500/30 rounded-lg text-sm text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </motion.div>
              </div>

              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 hover:bg-indigo-600/20 rounded-lg transition-colors"
              >
                {darkMode ? (
                  <SunIcon className="w-5 h-5 text-amber-400" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-indigo-400" />
                )}
              </motion.button>

              {user ? (
                <>
                  {/* Notifications */}
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowNotifications(!showNotifications)}
                      className="p-2 hover:bg-indigo-600/20 rounded-lg transition-colors relative"
                    >
                      <BellIcon className="w-5 h-5 text-indigo-400" />
                      {unreadCount > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white"
                        >
                          {unreadCount}
                        </motion.span>
                      )}
                    </motion.button>

                    {/* Notifications Panel */}
                    <AnimatePresence>
                      {showNotifications && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-2xl border border-indigo-500/30 overflow-hidden"
                        >
                          <div className="p-4 border-b border-indigo-500/20">
                            <h3 className="text-white font-semibold">Notifications</h3>
                          </div>
                          <div className="max-h-96 overflow-y-auto">
                            {notifications.map(notif => (
                              <div
                                key={notif.id}
                                className={`p-4 border-b border-indigo-500/10 hover:bg-indigo-600/10 transition-colors cursor-pointer
                                  ${!notif.read ? 'bg-indigo-600/5' : ''}
                                `}
                              >
                                <div className="flex items-start gap-3">
                                  <div className={`w-2 h-2 rounded-full mt-2 ${notif.read ? 'bg-slate-500' : 'bg-indigo-400'}`} />
                                  <div className="flex-1">
                                    <p className="text-sm text-white">{notif.text}</p>
                                    <p className="text-xs text-indigo-300 mt-1">{notif.time}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="p-3 text-center border-t border-indigo-500/20">
                            <button className="text-sm text-indigo-400 hover:text-indigo-300">
                              Mark all as read
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Profile Menu */}
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                      className="flex items-center gap-2 p-1.5 pr-3 hover:bg-indigo-600/20 rounded-xl transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                        {getInitials()}
                      </div>
                      <span className="hidden lg:block text-sm text-white">{user?.full_name?.split(' ')[0]}</span>
                      <ChevronDownIcon className={`w-4 h-4 text-indigo-400 transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    {/* Profile Dropdown */}
                    <AnimatePresence>
                      {profileMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-xl shadow-2xl border border-indigo-500/30 overflow-hidden"
                        >
                          <div className="p-3 border-b border-indigo-500/20">
                            <p className="text-sm text-white font-medium">{user?.full_name}</p>
                            <p className="text-xs text-indigo-300 truncate">{user?.email}</p>
                          </div>
                          <div className="p-2">
                            <Link
                              to="/profile"
                              className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-600/20 rounded-lg transition-colors"
                            >
                              <UserCircleIcon className="w-4 h-4" />
                              Profile
                            </Link>
                            <Link
                              to="/settings"
                              className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-600/20 rounded-lg transition-colors"
                            >
                              <Cog6ToothIcon className="w-4 h-4" />
                              Settings
                            </Link>
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            >
                              <ArrowRightOnRectangleIcon className="w-4 h-4" />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm text-indigo-200 hover:text-white hover:bg-indigo-600/20 rounded-lg transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-indigo-600/20 rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="w-6 h-6 text-indigo-400" />
                ) : (
                  <Bars3Icon className="w-6 h-6 text-indigo-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-indigo-500/20 bg-slate-900/95 backdrop-blur-lg"
            >
              <div className="px-4 py-4 space-y-2">
                {/* Mobile Search */}
                <div className="relative mb-4">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white/5 border border-indigo-500/30 rounded-lg text-sm text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Mobile Navigation Links */}
                {navLinks.map((link) => {
                  if (link.protected && !user) return null;
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
                        ${active 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                          : 'text-indigo-200 hover:bg-indigo-600/20'
                        }
                      `}
                    >
                      {active ? <link.activeIcon className="w-5 h-5" /> : <link.icon className="w-5 h-5" />}
                      <span className="text-sm font-medium">{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16 lg:h-20" />
    </>
  );
}