// components/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';

const ProtectedRoute = ({ children, adminOnly = false, requiredRoles = [] }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      
      try {
        // Get token from localStorage - check for 'access_token' (what Login stores)
        const token = localStorage.getItem('access_token');
        
        // Check if token exists
        if (!token) {
          setIsAuthenticated(false);
          setIsAuthorized(false);
          setIsLoading(false);
          return;
        }

        // Get roles from localStorage
        const rolesStr = localStorage.getItem('user_roles');
        let roles = [];
        
        if (rolesStr) {
          try {
            roles = JSON.parse(rolesStr);
          } catch (e) {
            console.error('Error parsing roles:', e);
            roles = [];
          }
        }

        // Check authentication - token exists
        setIsAuthenticated(true);

        // Check authorization
        if (adminOnly) {
          const isAdmin = roles.includes('admin');
          setIsAuthorized(isAdmin);
        }
        // Required roles check
        else if (requiredRoles.length > 0) {
          const hasRequiredRole = requiredRoles.some(role => roles.includes(role));
          setIsAuthorized(hasRequiredRole);
        }
        // Regular user access
        else {
          setIsAuthorized(true);
        }

      } catch (error) {
        console.error('Auth check error:', error);
        setIsAuthenticated(false);
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [adminOnly, requiredRoles, location.pathname]);

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="relative">
            {/* Animated rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 border-4 border-indigo-400 border-t-transparent rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-20 h-20 border-4 border-purple-400 border-b-transparent rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg animate-pulse" />
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-indigo-200 text-lg mt-6"
          >
            Verifying access...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Not authorized
  if (!isAuthorized) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4"
      >
        <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 text-center">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H9m3-6V8m0 0V6m0 2h2m-2 0H9m12 4a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.div>
          
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-indigo-200 mb-6">
            You don't have permission to access this page. Please contact an administrator if you believe this is a mistake.
          </p>
          
          <div className="flex flex-col gap-3">
            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-medium transition-colors"
            >
              Go Back
            </button>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white font-medium transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Authorized - render children
  return children;
};

// Role-based route components for convenience
export const AdminRoute = ({ children }) => (
  <ProtectedRoute adminOnly={true}>{children}</ProtectedRoute>
);

export const PremiumRoute = ({ children }) => (
  <ProtectedRoute requiredRoles={['premium', 'admin']}>{children}</ProtectedRoute>
);

export const ModeratorRoute = ({ children }) => (
  <ProtectedRoute requiredRoles={['moderator', 'admin']}>{children}</ProtectedRoute>
);

export const PublicOnlyRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const location = useLocation();
  
  if (token) {
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }
  
  return children;
};

export default ProtectedRoute;