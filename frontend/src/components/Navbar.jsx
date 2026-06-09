import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Get token and user from localStorage
  const token = localStorage.getItem('token') || localStorage.getItem('access_token');
  
  useEffect(() => {
    // Get user data
    const userStr = localStorage.getItem('user');
    if (userStr) {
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
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_roles');
    setUser(null);
    navigate('/login');
  };

  const getInitials = () => {
    if (!user?.full_name) return 'U';
    return user.full_name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/jobs', label: 'Jobs' },
    { path: '/ai', label: 'AI Playground' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/resume', label: 'Resume' },
    { path: '/profile', label: 'Profile', protected: true },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 transition-all duration-300 ${
          scrolled 
            ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg border-b border-indigo-500/20' 
            : 'bg-gradient-to-b from-slate-900/80 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg"
            >
              <span className="text-white font-bold text-xl">SC</span>
            </motion.div>
            <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              SmartCareer
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.protected && !token) return null;
              return (
                <NavLink 
                  key={link.path} 
                  to={link.path} 
                  isActive={isActive(link.path)}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {token ? (
              <>
                {/* User Avatar with Dropdown */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-semibold cursor-pointer hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                  >
                    {getInitials()}
                  </motion.button>

                  {/* Profile Dropdown */}
                  <AnimatePresence>
                    {profileMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-xl shadow-2xl border border-indigo-500/30 overflow-hidden z-50"
                      >
                        <div className="p-3 border-b border-indigo-500/20">
                          <p className="text-sm text-white font-medium">{user?.full_name || 'User'}</p>
                          <p className="text-xs text-indigo-300 truncate">{user?.email || ''}</p>
                        </div>
                        <div className="p-2">
                          <Link
                            to="/profile"
                            className="block w-full text-left px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-600/20 rounded-lg transition-colors"
                            onClick={() => setProfileMenuOpen(false)}
                          >
                            View Profile
                          </Link>
                          <Link
                            to="/settings"
                            className="block w-full text-left px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-600/20 rounded-lg transition-colors"
                            onClick={() => setProfileMenuOpen(false)}
                          >
                            Settings
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                          >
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
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <svg 
                className="w-6 h-6 text-indigo-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 border-t border-indigo-500/20 pt-4"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  if (link.protected && !token) return null;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-4 py-3 rounded-lg transition-colors ${
                        isActive(link.path)
                          ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white'
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />
    </>
  );
}

// NavLink Component
function NavLink({ to, children, isActive }) {
  return (
    <Link to={to}>
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="relative"
      >
        <span className={`text-sm font-medium transition-colors cursor-pointer ${
          isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
        }`}>
          {children}
        </span>
        {isActive && (
          <motion.div 
            layoutId="navbar-underline"
            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-400 to-cyan-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    </Link>
  );
}