import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { 
  UserCircleIcon, 
  EnvelopeIcon, 
  CalendarIcon, 
  ShieldCheckIcon,
  PencilSquareIcon,
  ArrowPathIcon,
  DocumentTextIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  CheckBadgeIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon
} from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    skills: []
  })
  const [activeTab, setActiveTab] = useState('profile')
  const [newSkill, setNewSkill] = useState('')
  const [updating, setUpdating] = useState(false)
  
  const navigate = useNavigate()

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    setLoading(true)
    try {
      const response = await api.get('/users/me')
      setUser(response.data)
      setFormData({
        full_name: response.data.full_name || '',
        email: response.data.email || '',
        phone: response.data.phone || '',
        location: response.data.location || '',
        bio: response.data.bio || '',
        skills: response.data.skills || []
      })
      setError('')
    } catch (err) {
      console.error('Error fetching profile:', err)
      setError('Failed to load profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }))
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setUpdating(true)
    try {
      const response = await api.put('/users/me', formData)
      setUser(response.data)
      setEditMode(false)
      // Show success message (you can add a toast notification here)
    } catch (err) {
      console.error('Error updating profile:', err)
      setError('Failed to update profile. Please try again.')
    } finally {
      setUpdating(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('user_roles')
    navigate('/login')
  }

  // Get initials for avatar
  const getInitials = () => {
    if (!user?.full_name) return '?'
    return user.full_name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2)
  }

  // Get random gradient color based on user id
  const getAvatarGradient = () => {
    const gradients = [
      'from-indigo-500 to-purple-600',
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-600',
      'from-orange-500 to-pink-500',
      'from-red-500 to-yellow-500',
      'from-purple-500 to-pink-600'
    ]
    const index = (user?.id || 0) % gradients.length
    return gradients[index]
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <ArrowPathIcon className="h-12 w-12 text-indigo-400 animate-spin mx-auto mb-4" />
          <p className="text-indigo-200 text-lg">Loading your profile...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-8 max-w-md text-center">
          <p className="text-red-200 mb-4">{error}</p>
          <button 
            onClick={fetchUserProfile}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-indigo-200">Manage your personal information and preferences</p>
        </div>

        {/* Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Sidebar Card */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden sticky top-8">
              
              {/* Profile Summary */}
              <div className="p-6 text-center border-b border-white/10">
                <div className="relative inline-block">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${getAvatarGradient()} flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4 shadow-xl`}>
                    {getInitials()}
                  </div>
                  <button 
                    onClick={() => setEditMode(true)}
                    className="absolute bottom-0 right-0 p-1.5 bg-indigo-600 hover:bg-indigo-700 rounded-full text-white shadow-lg transition-colors duration-200"
                  >
                    <PencilSquareIcon className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-white">{user?.full_name}</h2>
                <p className="text-indigo-200 text-sm mt-1">{user?.email}</p>
                <div className="mt-3 flex justify-center">
                  <span className="px-3 py-1 bg-indigo-600/30 text-indigo-200 text-xs rounded-full border border-indigo-500/50">
                    {user?.role || 'User'}
                  </span>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="p-4">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                    activeTab === 'profile' 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-indigo-200 hover:bg-white/10'
                  }`}
                >
                  <UserCircleIcon className="h-5 w-5" />
                  <span>Profile Info</span>
                </button>
                <button
                  onClick={() => setActiveTab('skills')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                    activeTab === 'skills' 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-indigo-200 hover:bg-white/10'
                  }`}
                >
                  <BriefcaseIcon className="h-5 w-5" />
                  <span>Skills & Expertise</span>
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                    activeTab === 'activity' 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-indigo-200 hover:bg-white/10'
                  }`}
                >
                  <DocumentTextIcon className="h-5 w-5" />
                  <span>Activity</span>
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-4 transition-all duration-200 ${
                    activeTab === 'settings' 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-indigo-200 hover:bg-white/10'
                  }`}
                >
                  <Cog6ToothIcon className="h-5 w-5" />
                  <span>Settings</span>
                </button>
                
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/20 transition-all duration-200"
                >
                  <ArrowLeftOnRectangleIcon className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            
            {/* Edit Mode Form */}
            {editMode ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                <h3 className="text-xl font-bold text-white mb-6">Edit Profile</h3>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  
                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Bio</label>
                    <textarea
                      name="bio"
                      rows="3"
                      value={formData.bio}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      disabled={updating}
                      className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg text-white transition-colors duration-200"
                    >
                      {updating ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditMode(false)}
                      className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* View Mode */
              <>
                {/* Profile Info Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    {/* Personal Info Card */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Personal Information</h3>
                        <button
                          onClick={() => setEditMode(true)}
                          className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm transition-colors duration-200"
                        >
                          <PencilSquareIcon className="h-4 w-4" />
                          <span>Edit Profile</span>
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <p className="text-indigo-200 text-sm">Full Name</p>
                          <p className="text-white font-medium">{user?.full_name || 'Not provided'}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-indigo-200 text-sm">Email Address</p>
                          <p className="text-white font-medium">{user?.email}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-indigo-200 text-sm">Phone</p>
                          <p className="text-white font-medium">{user?.phone || 'Not provided'}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-indigo-200 text-sm">Location</p>
                          <p className="text-white font-medium">{user?.location || 'Not provided'}</p>
                        </div>
                      </div>
                      
                      {user?.bio && (
                        <div className="mt-6">
                          <p className="text-indigo-200 text-sm mb-2">Bio</p>
                          <p className="text-white bg-white/5 p-4 rounded-lg">{user.bio}</p>
                        </div>
                      )}
                    </div>

                    {/* Account Info Card */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                      <h3 className="text-xl font-bold text-white mb-6">Account Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start space-x-3">
                          <CalendarIcon className="h-5 w-5 text-indigo-400 mt-0.5" />
                          <div>
                            <p className="text-indigo-200 text-sm">Member Since</p>
                            <p className="text-white">
                              {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              }) : 'N/A'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <ShieldCheckIcon className="h-5 w-5 text-indigo-400 mt-0.5" />
                          <div>
                            <p className="text-indigo-200 text-sm">Account Status</p>
                            <p className="text-green-400 font-medium">Active</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Skills Tab */}
                {activeTab === 'skills' && (
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Skills & Expertise</h3>
                    
                    {/* Skills List */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-indigo-200 mb-3">
                        Your Skills
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.length > 0 ? (
                          formData.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="group relative px-4 py-2 bg-indigo-600/30 text-indigo-200 rounded-lg border border-indigo-500/50 flex items-center space-x-2"
                            >
                              <CheckBadgeIcon className="h-4 w-4 text-indigo-400" />
                              <span>{skill}</span>
                              <button
                                onClick={() => handleRemoveSkill(skill)}
                                className="ml-2 text-indigo-300 hover:text-red-400 transition-colors duration-200"
                              >
                                ×
                              </button>
                            </span>
                          ))
                        ) : (
                          <p className="text-indigo-200">No skills added yet</p>
                        )}
                      </div>
                    </div>

                    {/* Add New Skill */}
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add a skill (e.g., React, Python)"
                        className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                      />
                      <button
                        onClick={handleAddSkill}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-colors duration-200"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                )}

                {/* Activity Tab */}
                {activeTab === 'activity' && (
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                        <DocumentTextIcon className="h-5 w-5 text-indigo-400" />
                        <div className="flex-1">
                          <p className="text-white">Uploaded resume for analysis</p>
                          <p className="text-xs text-indigo-200">2 days ago</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                        <BriefcaseIcon className="h-5 w-5 text-indigo-400" />
                        <div className="flex-1">
                          <p className="text-white">Applied for Software Engineer position</p>
                          <p className="text-xs text-indigo-200">5 days ago</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                        <AcademicCapIcon className="h-5 w-5 text-indigo-400" />
                        <div className="flex-1">
                          <p className="text-white">Completed AI skills assessment</p>
                          <p className="text-xs text-indigo-200">1 week ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Account Settings</h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div>
                          <p className="text-white font-medium">Email Notifications</p>
                          <p className="text-sm text-indigo-200">Receive updates about your applications</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div>
                          <p className="text-white font-medium">Two-Factor Authentication</p>
                          <p className="text-sm text-indigo-200">Add extra security to your account</p>
                        </div>
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm transition-colors duration-200">
                          Enable
                        </button>
                      </div>

                      <div className="pt-6 border-t border-white/10">
                        <button className="px-4 py-2 bg-red-600/30 hover:bg-red-600/50 text-red-200 rounded-lg transition-colors duration-200">
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Animation Styles */}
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
      `}</style>
    </div>
  )
}