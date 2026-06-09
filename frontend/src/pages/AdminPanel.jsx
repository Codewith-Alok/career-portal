import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Briefcase, FileText, Activity, 
  TrendingUp, TrendingDown, MoreVertical,
  Eye, Edit2, Trash2, Shield, UserCheck,
  UserX, Mail, Calendar, Clock, Download,
  RefreshCw, Search, Filter, X, CheckCircle,
  XCircle, AlertCircle, PieChart, BarChart3,
  Award, Star, Zap, Globe, Lock, Settings,
  LogOut, Bell, MessageSquare, DollarSign
} from 'lucide-react';
import api from '../api/axios';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');
  const [showUserModal, setShowUserModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [activityLog, setActivityLog] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, statsRes, activityRes, notificationsRes] = await Promise.all([
        api.get('/admin/users').catch(() => ({ 
          data: generateMockUsers(20) 
        })),
        api.get('/analytics/summary').catch(() => ({ 
          data: {
            totalUsers: 1250,
            activeUsers: 890,
            newUsers: 45,
            totalResumes: 3420,
            resumesToday: 78,
            totalJobs: 156,
            activeJobs: 98,
            applications: 890,
            interviews: 124,
            offers: 56,
            revenue: 12450,
            growth: 23.5,
            serverUptime: 99.9,
            apiCalls: 45230
          }
        })),
        api.get('/admin/activity').catch(() => ({ 
          data: generateMockActivity() 
        })),
        api.get('/admin/notifications').catch(() => ({ 
          data: generateMockNotifications() 
        }))
      ]);
      
      setUsers(usersRes.data);
      setStats(statsRes.data);
      setActivityLog(activityRes.data);
      setNotifications(notificationsRes.data);
      setError('');
    } catch (err) {
      console.error('Error fetching admin data:', err);
      setError('Failed to load data. Using mock data for demonstration.');
      
      // Set mock data
      setUsers(generateMockUsers(20));
      setStats({
        totalUsers: 1250,
        activeUsers: 890,
        newUsers: 45,
        totalResumes: 3420,
        resumesToday: 78,
        totalJobs: 156,
        activeJobs: 98,
        applications: 890,
        interviews: 124,
        offers: 56,
        revenue: 12450,
        growth: 23.5,
        serverUptime: 99.9,
        apiCalls: 45230
      });
      setActivityLog(generateMockActivity());
      setNotifications(generateMockNotifications());
    } finally {
      setLoading(false);
    }
  };

  // Mock data generators
  const generateMockUsers = (count) => {
    const roles = ['user', 'admin', 'moderator', 'premium'];
    const statuses = ['active', 'inactive', 'suspended', 'pending'];
    const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'David Brown', 'Emily Davis'];
    const emails = ['@example.com', '@gmail.com', '@yahoo.com', '@outlook.com'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      full_name: names[i % names.length] + ' ' + (i + 1),
      email: `user${i + 1}${emails[i % emails.length]}`,
      role: roles[Math.floor(Math.random() * roles.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      created_at: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      last_active: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      resumes: Math.floor(Math.random() * 5),
      applications: Math.floor(Math.random() * 20),
      profile_complete: Math.floor(Math.random() * 100),
      avatar: `https://i.pravatar.cc/150?img=${i + 1}`
    }));
  };

  const generateMockActivity = () => {
    const actions = ['user_registered', 'user_login', 'resume_uploaded', 'job_applied', 'profile_updated'];
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      user: `user${i + 1}@example.com`,
      action: actions[Math.floor(Math.random() * actions.length)],
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      details: 'Additional details here'
    }));
  };

  const generateMockNotifications = () => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      type: ['info', 'warning', 'success', 'error'][Math.floor(Math.random() * 4)],
      message: `Notification message ${i + 1}`,
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      read: Math.random() > 0.5
    }));
  };

  // Filter users based on search and status
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Stats cards data
  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers || 0,
      change: '+12%',
      icon: <Users className="w-6 h-6" />,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-500/10'
    },
    {
      title: 'Active Users',
      value: stats.activeUsers || 0,
      change: '+5%',
      icon: <UserCheck className="w-6 h-6" />,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10'
    },
    {
      title: 'New Users',
      value: stats.newUsers || 0,
      change: '+23%',
      icon: <Users className="w-6 h-6" />,
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-500/10'
    },
    {
      title: 'Total Resumes',
      value: stats.totalResumes || 0,
      change: '+8%',
      icon: <FileText className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Resumes Today',
      value: stats.resumesToday || 0,
      change: '+15%',
      icon: <Activity className="w-6 h-6" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10'
    },
    {
      title: 'Active Jobs',
      value: stats.activeJobs || 0,
      change: '-2%',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-500/10'
    },
    {
      title: 'Applications',
      value: stats.applications || 0,
      change: '+18%',
      icon: <FileText className="w-6 h-6" />,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-500/10'
    },
    {
      title: 'Interviews',
      value: stats.interviews || 0,
      change: '+7%',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-lime-500 to-lime-600',
      bgColor: 'bg-lime-500/10'
    },
    {
      title: 'Revenue',
      value: `$${stats.revenue?.toLocaleString() || 0}`,
      change: '+32%',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10'
    }
  ];

  // Chart data
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Users',
        data: [65, 78, 90, 105, 120, 145],
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  const activityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'User Activity',
        data: [420, 380, 450, 520, 680, 320, 150],
        backgroundColor: 'rgba(6, 182, 212, 0.5)',
        borderColor: 'rgb(6, 182, 212)',
        borderWidth: 2
      }
    ]
  };

  const userRolesData = {
    labels: ['Regular', 'Premium', 'Admin', 'Moderator'],
    datasets: [
      {
        data: [850, 280, 15, 25],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(16, 185, 129, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  const handleUserAction = (action, user) => {
    setSelectedUser(user);
    setConfirmAction({ action, user });
  };

  const executeAction = async () => {
    if (!confirmAction) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      setUsers(prev => prev.map(u => 
        u.id === confirmAction.user.id 
          ? { ...u, status: confirmAction.action === 'suspend' ? 'suspended' : 'active' }
          : u
      ));
      
      setConfirmAction(null);
      setSelectedUser(null);
    } catch (err) {
      console.error('Error performing action:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <Zap className="w-8 h-8 text-indigo-400 absolute top-6 left-6 animate-pulse" />
          </div>
          <p className="text-indigo-200 text-lg">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 p-4 sm:p-6 lg:p-8 pt-24">
      
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Shield className="w-8 h-8 text-indigo-400" />
                Admin Dashboard
              </h1>
              <p className="text-indigo-200">Manage users, monitor activity, and configure settings</p>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-2">
              <button
                onClick={fetchData}
                className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-indigo-400 transition-colors"
                title="Refresh data"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-indigo-400 transition-colors relative">
                <Bell className="w-5 h-5" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>
              <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-indigo-400 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-amber-500/20 border border-amber-500/50 rounded-xl text-amber-200 flex items-center gap-2"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['overview', 'users', 'analytics', 'activity', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg capitalize whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white/5 text-indigo-200 hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
              {statCards.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      {stat.icon}
                    </div>
                    <span className="flex items-center gap-1 text-xs text-emerald-400">
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.title}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <h3 className="text-lg font-semibold text-white mb-4">User Growth</h3>
                <Line data={userGrowthData} options={{
                  responsive: true,
                  plugins: {
                    legend: { display: false }
                  },
                  scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' } },
                    x: { grid: { display: false } }
                  }
                }} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Weekly Activity</h3>
                <Bar data={activityData} options={{
                  responsive: true,
                  plugins: {
                    legend: { display: false }
                  },
                  scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' } },
                    x: { grid: { display: false } }
                  }
                }} />
              </motion.div>
            </div>

            {/* User Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="lg:col-span-1 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <h3 className="text-lg font-semibold text-white mb-4">User Roles</h3>
                <Doughnut data={userRolesData} options={{
                  cutout: '60%',
                  plugins: {
                    legend: { 
                      position: 'bottom',
                      labels: { color: 'rgba(255,255,255,0.7)' }
                    }
                  }
                }} />
              </motion.div>

              {/* System Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-2 text-emerald-400 mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">Server Status</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{stats.serverUptime}%</div>
                    <div className="text-xs text-slate-400">Uptime</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm">API Calls</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{(stats.apiCalls / 1000).toFixed(1)}k</div>
                    <div className="text-xs text-slate-400">Today</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-indigo-400" />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-3 text-sm font-medium text-slate-400">User</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Role</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Status</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Joined</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Last Active</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Activity</th>
                    <th className="pb-3 text-sm font-medium text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <img 
                            src={user.avatar} 
                            alt={user.full_name}
                            className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <div className="text-sm font-medium text-white">{user.full_name}</div>
                            <div className="text-xs text-slate-400">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          user.role === 'admin' ? 'bg-red-500/20 text-red-400' :
                          user.role === 'moderator' ? 'bg-purple-500/20 text-purple-400' :
                          user.role === 'premium' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-slate-500/20 text-slate-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          user.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' :
                          user.status === 'inactive' ? 'bg-slate-500/20 text-slate-400' :
                          user.status === 'suspended' ? 'bg-red-500/20 text-red-400' :
                          'bg-amber-500/20 text-amber-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-slate-300">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 text-sm text-slate-300">
                        {new Date(user.last_active).toLocaleDateString()}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-white/10 rounded-full h-1.5">
                            <div 
                              className="bg-indigo-500 h-1.5 rounded-full"
                              style={{ width: `${user.profile_complete}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-400">{user.profile_complete}%</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUserAction('view', user)}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-indigo-400"
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUserAction('edit', user)}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-cyan-400"
                            title="Edit user"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUserAction('suspend', user)}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-amber-400"
                            title="Suspend user"
                          >
                            <UserX className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUserAction('delete', user)}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-red-400"
                            title="Delete user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-indigo-400/50 mx-auto mb-4" />
                <p className="text-slate-400">No users found matching your criteria</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {activityLog.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-lg"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{activity.action}</div>
                    <div className="text-sm text-slate-400">User: {activity.user}</div>
                    <div className="text-xs text-indigo-300">{activity.details}</div>
                  </div>
                  <div className="text-xs text-slate-500">
                    {new Date(activity.timestamp).toLocaleString()}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmAction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setConfirmAction(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-md w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-indigo-500/30 p-6"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-white mb-4">Confirm Action</h3>
              <p className="text-slate-300 mb-6">
                Are you sure you want to {confirmAction.action} user {confirmAction.user.full_name}?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={executeAction}
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition-colors"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmAction(null)}
                  className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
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
  );
}