import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate, Link } from 'react-router-dom'
import { 
  EnvelopeIcon, 
  LockClosedIcon, 
  ArrowRightIcon,
  EyeIcon,
  EyeSlashIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user types
    if (err) setErr('')
  }

  const validateForm = () => {
    if (!formData.email.trim()) {
      setErr('Email is required')
      return false
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErr('Please enter a valid email address')
      return false
    }
    if (!formData.password) {
      setErr('Password is required')
      return false
    }
    if (formData.password.length < 6) {
      setErr('Password must be at least 6 characters')
      return false
    }
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    setErr('')
    
    try {
      const response = await api.post('/api/auth/login', {
        email: formData.email,
        password: formData.password
      })
      
      // Store token - store as both 'token' and 'access_token' for compatibility
      const token = response.data.access_token
      localStorage.setItem('token', token)
      localStorage.setItem('access_token', token)
      
      // Store user data
      const user = response.data.user || {}
      localStorage.setItem('user', JSON.stringify(user))
      
      // Store roles from response
      const roles = response.data.user?.roles || []
      localStorage.setItem('user_roles', JSON.stringify(roles))
      
      // Set remember me (extend session if needed)
      if (rememberMe) {
        // You can implement remember me functionality here
        localStorage.setItem('remember_me', 'true')
      }
      
      // Redirect to dashboard
      navigate('/dashboard')
      
    } catch (error) {
      console.error('Login error:', error)
      
      // Handle different error scenarios
      if (error.response?.status === 401) {
        setErr('Invalid email or password')
      } else if (error.response?.status === 404) {
        setErr('User not found')
      } else if (error.response?.status === 400) {
        setErr(error.response?.data?.msg || 'Invalid request')
      } else if (error.code === 'ECONNABORTED') {
        setErr('Connection timeout. Please try again.')
      } else if (!error.response) {
        setErr('Network error. Please check your connection.')
      } else {
        setErr('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Demo credentials for testing
  const fillDemoCredentials = () => {
    setFormData({
      email: 'demo@example.com',
      password: 'demo123'
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-lg rotate-45 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-lg rotate-12 animate-float animation-delay-2000"></div>
      </div>

      {/* Main card */}
      <div className="max-w-md w-full space-y-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 relative z-10 transform transition-all duration-500 hover:scale-[1.02]">
        
        {/* Logo/Brand */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <ShieldCheckIcon className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-indigo-200 text-sm">
            Sign in to continue to your account
          </p>
        </div>

        {/* Error message */}
        {err && (
          <div className="bg-red-500/20 border border-red-500/50 text-white px-4 py-3 rounded-lg text-sm animate-shake">
            <div className="flex items-center space-x-2">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{err}</span>
            </div>
          </div>
        )}

        {/* Demo credentials hint */}
        <div className="bg-indigo-600/20 border border-indigo-500/30 rounded-lg p-3">
          <p className="text-xs text-indigo-200 mb-2">Demo Credentials:</p>
          <button
            onClick={fillDemoCredentials}
            className="text-sm text-indigo-300 hover:text-indigo-200 underline flex items-center space-x-1"
          >
            <span>Use demo account</span>
            <ArrowRightIcon className="h-3 w-3" />
          </button>
        </div>

        {/* Login Form */}
        <form className="mt-8 space-y-6" onSubmit={submit}>
          <div className="space-y-4">
            
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-indigo-200 mb-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <EnvelopeIcon className="h-5 w-5 text-indigo-400 group-focus-within:text-indigo-300 transition-colors duration-200" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-indigo-200 mb-1">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-indigo-400 group-focus-within:text-indigo-300 transition-colors duration-200" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-indigo-400 hover:text-indigo-300 transition-colors duration-200" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-indigo-400 hover:text-indigo-300 transition-colors duration-200" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-white/10 rounded bg-white/5"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-indigo-200">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="/forgot-password" className="text-indigo-300 hover:text-indigo-200 transition-colors duration-200">
                Forgot your password?
              </a>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center items-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-[1.02] ${
                loading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRightIcon className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Sign up link */}
        <div className="text-center">
          <p className="text-sm text-indigo-200">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-indigo-300 hover:text-indigo-100 underline transition-colors duration-200">
              Sign up now
            </Link>
          </p>
        </div>

        {/* Security note */}
        <div className="mt-4 text-center">
          <p className="text-xs text-indigo-300/60">
            Secured by industry-standard encryption
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}