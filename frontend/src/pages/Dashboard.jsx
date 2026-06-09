import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, FileText, Briefcase, TrendingUp, 
  Calendar, Award, Target, Clock, Star,
  BookOpen, Code, MessageCircle, Bell,
  CheckCircle, AlertCircle, ExternalLink,
  BarChart2, PieChart, Activity, UserCheck,
  Zap, Shield, Download, Mail, Phone,
  MapPin, Linkedin, Github, Twitter
} from 'lucide-react';
import api from '../api/axios';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, [selectedTimeRange]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Get user data from localStorage
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : { name: 'John Doe' };
      
      const [summary, activities, notificationsData] = await Promise.all([
        api.get('/analytics/summary').catch(() => ({
          data: {
            profile_views: '1,234',
            resume_score: 85,
            job_matches: 24,
            applications: 12,
            interviews: 4,
            offers: 2,
            profile_strength: 80,
            skill_gap: 3,
            average_response_time: '2.5 days',
            market_demand: 'High'
          }
        })),
        api.get('/analytics/recent-activity').catch(() => ({
          data: [
            {
              id: 1,
              type: 'application',
              title: 'Applied to Senior Frontend Developer',
              company: 'TechCorp Inc.',
              time: '2 hours ago',
              status: 'pending',
              icon: 'briefcase'
            },
            {
              id: 2,
              type: 'view',
              title: 'Your profile was viewed',
              company: 'Google Recruiter',
              time: '5 hours ago',
              status: 'new',
              icon: 'eye'
            },
            {
              id: 3,
              type: 'message',
              title: 'New message from HR',
              company: 'Microsoft',
              time: '1 day ago',
              status: 'read',
              icon: 'message'
            },
            {
              id: 4,
              type: 'interview',
              title: 'Interview scheduled',
              company: 'Amazon',
              time: '2 days ago',
              status: 'upcoming',
              icon: 'calendar'
            }
          ]
        })),
        api.get('/notifications').catch(() => ({
          data: [
            { id: 1, text: 'Your resume was viewed by 5 recruiters', time: '1 hour ago', read: false },
            { id: 2, text: 'New job match: Senior React Developer', time: '3 hours ago', read: false },
            { id: 3, text: 'Complete your profile to get better matches', time: '1 day ago', read: true }
          ]
        }))
      ]);
      
      setData({ ...summary.data, user });
      setRecentActivity(activities.data || []);
      setNotifications(notificationsData.data || []);
      setError('');
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!data?.user?.name) return 'JD';
    return data.user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  // Stats cards data
  const stats = [
    { 
      icon: <Users className="w-6 h-6" />, 
      label: 'Profile Views', 
      value: data?.profile_views || '1,234',
      change: '+12%',
      changeType: 'increase',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-500/10'
    },
    { 
      icon: <FileText className="w-6 h-6" />, 
      label: 'Resume Score', 
      value: data?.resume_score || '85',
      suffix: '%',
      change: '+5%',
      changeType: 'increase',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-500/10'
    },
    { 
      icon: <Briefcase className="w-6 h-6" />, 
      label: 'Job Matches', 
      value: data?.job_matches || '24',
      change: '+8',
      changeType: 'increase',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10'
    },
    { 
      icon: <Target className="w-6 h-6" />, 
      label: 'Applications', 
      value: data?.applications || '12',
      change: '+3',
      changeType: 'increase',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10'
    },
    { 
      icon: <Calendar className="w-6 h-6" />, 
      label: 'Interviews', 
      value: data?.interviews || '4',
      change: '+2',
      changeType: 'increase',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-500/10'
    },
    { 
      icon: <Award className="w-6 h-6" />, 
      label: 'Offers', 
      value: data?.offers || '2',
      change: '+1',
      changeType: 'increase',
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-500/10'
    }
  ];

  // Application trend chart data
  const getApplicationTrendData = () => {
    const dataMap = {
      week: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        values: [4, 6, 8, 12, 10, 5, 3]
      },
      month: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        values: [12, 18, 24, 30]
      },
      year: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        values: [45, 52, 48, 60, 55, 70]
      }
    };
    
    const selected = dataMap[selectedTimeRange] || dataMap.week;
    
    return {
      labels: selected.labels,
      datasets: [
        {
          label: 'Applications',
          data: selected.values,
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          borderColor: 'rgb(99, 102, 241)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgb(99, 102, 241)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    };
  };

  // Skill analysis data
  const skillData = {
    labels: ['Technical', 'Soft Skills', 'Experience', 'Education', 'Leadership'],
    datasets: [
      {
        data: [85, 70, 90, 80, 65],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  // Job category distribution
  const jobCategoryData = {
    labels: ['Frontend', 'Backend', 'Full Stack', 'DevOps', 'Data Science'],
    datasets: [
      {
        data: [8, 6, 10, 4, 5],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  // Recommended jobs
  const recommendedJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA (Remote)',
      salary: '$120k - $150k',
      match: '95%',
      skills: ['React', 'TypeScript', 'Next.js']
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'InnovateLabs',
      location: 'New York, NY',
      salary: '$130k - $160k',
      match: '92%',
      skills: ['Node.js', 'React', 'PostgreSQL']
    },
    {
      id: 3,
      title: 'DevOps Specialist',
      company: 'CloudScale',
      location: 'Remote',
      salary: '$140k - $170k',
      match: '88%',
      skills: ['AWS', 'Kubernetes', 'Terraform']
    }
  ];

  // Upcoming interviews
  const upcomingInterviews = [
    {
      id: 1,
      company: 'Google',
      position: 'Senior Frontend Developer',
      date: '2024-01-20',
      time: '2:00 PM',
      type: 'Technical Interview'
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Full Stack Engineer',
      date: '2024-01-22',
      time: '11:00 AM',
      type: 'HR Interview'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <Zap className="w-8 h-8 text-indigo-400 absolute top-6 left-6 animate-pulse" />
          </div>
          <p className="text-indigo-200 text-lg">Loading your dashboard...</p>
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
        
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Header with Profile */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                {getUserInitials()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-900"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">
                Welcome back, {data?.user?.name || 'John'}! 👋
              </h1>
              <p className="text-indigo-200">Here's what's happening with your job search</p>
            </div>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors relative">
              <Bell className="w-5 h-5 text-indigo-400" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
          </div>
        </motion.div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-indigo-500/50 transition-all"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                {stat.icon}
              </div>
              <div className="text-xl font-bold text-white mb-1">
                {stat.value}{stat.suffix || ''}
              </div>
              <div className="text-xs text-slate-400 mb-2">{stat.label}</div>
              <div className={`flex items-center gap-1 text-xs ${stat.changeType === 'increase' ? 'text-emerald-400' : 'text-red-400'}`}>
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Application Trends Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white">Application Trends</h3>
                <p className="text-sm text-indigo-200">Track your application activity</p>
              </div>
              <div className="flex gap-2">
                {['week', 'month', 'year'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setSelectedTimeRange(range)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      selectedTimeRange === range
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/5 text-indigo-200 hover:bg-white/10'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <Line data={getApplicationTrendData()} options={{ 
              responsive: true,
              plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: 'rgba(0,0,0,0.8)' }
              },
              scales: {
                y: { 
                  grid: { color: 'rgba(255,255,255,0.1)' },
                  ticks: { color: 'rgba(255,255,255,0.7)' }
                },
                x: { 
                  grid: { display: false },
                  ticks: { color: 'rgba(255,255,255,0.7)' }
                }
              }
            }} />
          </motion.div>

          {/* Skill Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Skill Analysis</h3>
            <div className="relative">
              <Doughnut data={skillData} options={{
                cutout: '70%',
                plugins: {
                  legend: { 
                    position: 'bottom',
                    labels: { 
                      color: 'rgba(255,255,255,0.7)',
                      font: { size: 11 }
                    }
                  }
                }
              }} />
            </div>
            <div className="mt-4 p-3 bg-indigo-600/20 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-indigo-200">Overall Score</span>
                <span className="text-white font-bold">{data?.resume_score || 85}%</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Job Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Job Categories</h3>
            <Doughnut data={jobCategoryData} options={{
              cutout: '60%',
              plugins: {
                legend: { 
                  position: 'bottom',
                  labels: { 
                    color: 'rgba(255,255,255,0.7)',
                    font: { size: 11 }
                  }
                }
              }
            }} />
          </motion.div>

          {/* Recommended Jobs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white">Recommended Jobs</h3>
                <p className="text-sm text-indigo-200">Based on your profile</p>
              </div>
              <Link to="/jobs">
                <button className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                  View All
                  <ExternalLink className="w-4 h-4" />
                </button>
              </Link>
            </div>
            
            <div className="space-y-4">
              {recommendedJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
                    {job.company[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-white font-medium">{job.title}</h4>
                        <p className="text-sm text-indigo-200">{job.company}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                          {job.match} Match
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {job.skills.map((skill, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-indigo-600/20 text-indigo-300 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-indigo-300">
                      <span>{job.location}</span>
                      <span>{job.salary}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Upcoming Interviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Upcoming Interviews</h3>
            <div className="space-y-4">
              {upcomingInterviews.map((interview, i) => (
                <div key={i} className="p-4 bg-indigo-600/20 rounded-xl border border-indigo-500/30">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-medium">{interview.company}</h4>
                    <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                      {interview.type}
                    </span>
                  </div>
                  <p className="text-sm text-indigo-200 mb-2">{interview.position}</p>
                  <div className="flex items-center gap-4 text-xs text-indigo-300">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {interview.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {interview.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                <p className="text-sm text-indigo-200">Your latest interactions</p>
              </div>
              <button className="text-sm text-indigo-400 hover:text-indigo-300">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={activity.id || i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-indigo-500/50 transition-all"
                >
                  <div className={`w-10 h-10 rounded-full ${
                    activity.type === 'application' ? 'bg-indigo-500/20' :
                    activity.type === 'view' ? 'bg-cyan-500/20' :
                    activity.type === 'message' ? 'bg-purple-500/20' :
                    'bg-emerald-500/20'
                  } flex items-center justify-center`}>
                    {activity.icon === 'briefcase' && <Briefcase className="w-5 h-5 text-indigo-400" />}
                    {activity.icon === 'eye' && <Users className="w-5 h-5 text-cyan-400" />}
                    {activity.icon === 'message' && <MessageCircle className="w-5 h-5 text-purple-400" />}
                    {activity.icon === 'calendar' && <Calendar className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-white font-medium">{activity.title}</div>
                        <div className="text-sm text-indigo-200">{activity.company}</div>
                      </div>
                      {activity.status === 'new' && (
                        <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                          New
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-indigo-300 mt-1">{activity.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Profile Completion Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl p-6 border border-indigo-500/30"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Complete Your Profile</h3>
                <p className="text-indigo-200">Get better job matches by completing your profile</p>
              </div>
            </div>
            
            <div className="flex-1 max-w-md">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-indigo-200">Profile Strength</span>
                <span className="text-white font-bold">{data?.profile_strength || 80}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${data?.profile_strength || 80}%` }}
                ></div>
              </div>
              <div className="flex gap-2 mt-3">
                <span className="text-xs px-2 py-1 bg-white/5 text-indigo-300 rounded-full">Add Skills</span>
                <span className="text-xs px-2 py-1 bg-white/5 text-indigo-300 rounded-full">Add Experience</span>
                <span className="text-xs px-2 py-1 bg-white/5 text-indigo-300 rounded-full">Upload Resume</span>
              </div>
            </div>
            
            <Link to="/profile">
              <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all whitespace-nowrap">
                Complete Profile
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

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