import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BriefcaseIcon, 
  MapPinIcon, 
  CurrencyDollarIcon,
  BuildingOfficeIcon,
  ClockIcon,
  AcademicCapIcon,
  StarIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  BookmarkIcon,
  ShareIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({
    type: 'all',
    experience: 'all',
    salary: 'all',
    location: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  // Job types for filter
  const jobTypes = ['all', 'Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];
  const experienceLevels = ['all', 'Entry Level', 'Mid Level', 'Senior', 'Lead'];
  const salaryRanges = ['all', '0-50k', '50k-100k', '100k-150k', '150k+'];
  const locations = ['all', 'Remote', 'New York', 'San Francisco', 'London', 'Bangalore'];

  useEffect(() => {
    fetchJobs();
    // Load saved jobs from localStorage
    const saved = localStorage.getItem('savedJobs');
    if (saved) {
      setSavedJobs(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    applyFilters();
  }, [jobs, searchTerm, filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await api.get('/jobs/list');
      setJobs(response.data);
      setFilteredJobs(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError('Failed to load jobs. Please try again.');
      
      // Mock data for demonstration
      const mockJobs = [
        {
          id: 1,
          title: "Senior Frontend Developer",
          company: "TechCorp Inc.",
          location: "San Francisco, CA (Remote)",
          salary: "$120k - $150k",
          type: "Full-time",
          experience: "Senior",
          description: "We're looking for an experienced Frontend Developer with React expertise to join our innovative team. You'll work on cutting-edge projects and help shape the future of web applications.",
          requirements: ["5+ years React experience", "TypeScript", "Next.js", "Tailwind CSS"],
          posted: "2 days ago",
          logo: "TC",
          color: "from-indigo-600 to-blue-600"
        },
        {
          id: 2,
          title: "Backend Engineer",
          company: "DataFlow Systems",
          location: "New York, NY",
          salary: "$130k - $160k",
          type: "Full-time",
          experience: "Mid Level",
          description: "Join our backend team to build scalable microservices and APIs. Work with modern technologies and solve challenging problems.",
          requirements: ["Node.js", "Python", "PostgreSQL", "AWS"],
          posted: "1 week ago",
          logo: "DF",
          color: "from-purple-600 to-pink-600"
        },
        {
          id: 3,
          title: "AI/ML Engineer",
          company: "NeuralWorks AI",
          location: "Remote",
          salary: "$140k - $180k",
          type: "Full-time",
          experience: "Senior",
          description: "Help us build the next generation of AI-powered tools. Work with cutting-edge ML models and large-scale data processing.",
          requirements: ["Python", "TensorFlow", "PyTorch", "NLP"],
          posted: "3 days ago",
          logo: "NW",
          color: "from-green-600 to-emerald-600"
        },
        {
          id: 4,
          title: "Product Manager",
          company: "InnovateLabs",
          location: "London, UK",
          salary: "£70k - £90k",
          type: "Full-time",
          experience: "Mid Level",
          description: "Lead product development for our B2B SaaS platform. Work closely with engineering, design, and stakeholders.",
          requirements: ["3+ years PM experience", "Tech background", "Agile", "Analytics"],
          posted: "5 days ago",
          logo: "IL",
          color: "from-orange-600 to-red-600"
        },
        {
          id: 5,
          title: "DevOps Engineer",
          company: "CloudScale",
          location: "Remote",
          salary: "$110k - $140k",
          type: "Contract",
          experience: "Mid Level",
          description: "Build and maintain our cloud infrastructure. Automate deployments and ensure system reliability.",
          requirements: ["AWS/Azure", "Kubernetes", "Terraform", "CI/CD"],
          posted: "1 day ago",
          logo: "CS",
          color: "from-cyan-600 to-teal-600"
        },
        {
          id: 6,
          title: "UX/UI Designer",
          company: "CreativeMinds",
          location: "Bangalore, India",
          salary: "₹25L - ₹35L",
          type: "Full-time",
          experience: "Entry Level",
          description: "Design beautiful and intuitive user interfaces for our products. Work with a creative team.",
          requirements: ["Figma", "Adobe XD", "User Research", "Prototyping"],
          posted: "4 days ago",
          logo: "CM",
          color: "from-pink-600 to-rose-600"
        }
      ];
      setJobs(mockJobs);
      setFilteredJobs(mockJobs);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...jobs];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Job type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(job => job.type === filters.type);
    }

    // Experience filter
    if (filters.experience !== 'all') {
      filtered = filtered.filter(job => job.experience === filters.experience);
    }

    // Location filter
    if (filters.location !== 'all') {
      filtered = filtered.filter(job => 
        job.location.includes(filters.location)
      );
    }

    setFilteredJobs(filtered);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      type: 'all',
      experience: 'all',
      salary: 'all',
      location: 'all'
    });
    setSearchTerm('');
  };

  const toggleSaveJob = (jobId) => {
    let updated;
    if (savedJobs.includes(jobId)) {
      updated = savedJobs.filter(id => id !== jobId);
    } else {
      updated = [...savedJobs, jobId];
    }
    setSavedJobs(updated);
    localStorage.setItem('savedJobs', JSON.stringify(updated));
  };

  // Pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <ArrowPathIcon className="h-12 w-12 text-indigo-400 animate-spin mx-auto mb-4" />
          <p className="text-indigo-200 text-lg">Loading amazing jobs for you...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <BriefcaseIcon className="h-10 w-10 text-indigo-400" />
            Find Your Dream Job
          </h1>
          <p className="text-indigo-200 text-lg">
            Discover {filteredJobs.length}+ opportunities matching your skills
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-indigo-400" />
              <input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <FunnelIcon className="h-5 w-5 text-indigo-400" />
              Filters
              {(filters.type !== 'all' || filters.experience !== 'all' || filters.location !== 'all') && (
                <span className="bg-indigo-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {Object.values(filters).filter(v => v !== 'all').length}
                </span>
              )}
            </button>

            {/* Clear Filters Button */}
            {(searchTerm || filters.type !== 'all' || filters.experience !== 'all' || filters.location !== 'all') && (
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-red-600/20 border border-red-500/30 rounded-xl text-red-300 hover:bg-red-600/30 transition-all flex items-center gap-2"
              >
                <XMarkIcon className="h-5 w-5" />
                Clear
              </button>
            )}
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Job Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Job Type</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters({...filters, type: e.target.value})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {jobTypes.map(type => (
                        <option key={type} value={type} className="bg-slate-800">
                          {type === 'all' ? 'All Types' : type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Experience Filter */}
                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Experience Level</label>
                    <select
                      value={filters.experience}
                      onChange={(e) => setFilters({...filters, experience: e.target.value})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {experienceLevels.map(level => (
                        <option key={level} value={level} className="bg-slate-800">
                          {level === 'all' ? 'All Levels' : level}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location Filter */}
                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Location</label>
                    <select
                      value={filters.location}
                      onChange={(e) => setFilters({...filters, location: e.target.value})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {locations.map(location => (
                        <option key={location} value={location} className="bg-slate-800">
                          {location === 'all' ? 'All Locations' : location}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Salary Filter */}
                  <div>
                    <label className="block text-sm font-medium text-indigo-200 mb-2">Salary Range</label>
                    <select
                      value={filters.salary}
                      onChange={(e) => setFilters({...filters, salary: e.target.value})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {salaryRanges.map(range => (
                        <option key={range} value={range} className="bg-slate-800">
                          {range === 'all' ? 'All Salaries' : range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-8">
            <p className="text-red-200 text-center">{error}</p>
          </div>
        )}

        {/* Job Listings */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <BriefcaseIcon className="h-16 w-16 text-indigo-400/50 mx-auto mb-4" />
            <h3 className="text-xl text-white mb-2">No jobs found</h3>
            <p className="text-indigo-200">Try adjusting your filters or search term</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-all overflow-hidden cursor-pointer"
                  onClick={() => setSelectedJob(job)}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${job.color || 'from-indigo-600/20 to-purple-600/20'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className="relative p-6">
                    {/* Save Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveJob(job.id);
                      }}
                      className="absolute top-4 right-4 p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      {savedJobs.includes(job.id) ? (
                        <StarIconSolid className="h-5 w-5 text-yellow-400" />
                      ) : (
                        <StarIcon className="h-5 w-5 text-indigo-400" />
                      )}
                    </button>

                    {/* Company Logo */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${job.color || 'from-indigo-600 to-purple-600'} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                        {job.logo || job.company[0]}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-indigo-200">
                          <BuildingOfficeIcon className="h-4 w-4" />
                          <span>{job.company}</span>
                        </div>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-indigo-200">
                        <MapPinIcon className="h-4 w-4 text-indigo-400" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-indigo-200">
                        <CurrencyDollarIcon className="h-4 w-4 text-indigo-400" />
                        <span>{job.salary || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-indigo-200">
                        <ClockIcon className="h-4 w-4 text-indigo-400" />
                        <span>{job.posted || 'Recently'}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 line-clamp-2 mb-4">
                      {job.description}
                    </p>

                    {/* Requirements Tags */}
                    {job.requirements && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.requirements.slice(0, 3).map((req, i) => (
                          <span key={i} className="px-2 py-1 bg-indigo-600/20 text-indigo-300 text-xs rounded-full border border-indigo-500/30">
                            {req}
                          </span>
                        ))}
                        {job.requirements.length > 3 && (
                          <span className="px-2 py-1 bg-white/5 text-indigo-300 text-xs rounded-full">
                            +{job.requirements.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Job Type Badge */}
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-indigo-600/30 text-indigo-200 text-xs rounded-full border border-indigo-500/50">
                        {job.type}
                      </span>
                      <button className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 text-sm">
                        View Details
                        <ChevronRightIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-lg transition-colors ${
                      currentPage === i + 1
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* Job Details Modal */}
        <AnimatePresence>
          {selectedJob && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedJob(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="max-w-2xl w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-indigo-500/30 p-6"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${selectedJob.color || 'from-indigo-600 to-purple-600'} flex items-center justify-center text-white font-bold text-2xl`}>
                      {selectedJob.logo || selectedJob.company[0]}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{selectedJob.title}</h2>
                      <p className="text-indigo-300">{selectedJob.company}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <XMarkIcon className="h-6 w-6 text-indigo-400" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-white/5 rounded-lg">
                    <MapPinIcon className="h-5 w-5 text-indigo-400 mb-1" />
                    <p className="text-sm text-indigo-200">Location</p>
                    <p className="text-white font-medium">{selectedJob.location}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <CurrencyDollarIcon className="h-5 w-5 text-indigo-400 mb-1" />
                    <p className="text-sm text-indigo-200">Salary</p>
                    <p className="text-white font-medium">{selectedJob.salary || 'Not specified'}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <BriefcaseIcon className="h-5 w-5 text-indigo-400 mb-1" />
                    <p className="text-sm text-indigo-200">Job Type</p>
                    <p className="text-white font-medium">{selectedJob.type}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <AcademicCapIcon className="h-5 w-5 text-indigo-400 mb-1" />
                    <p className="text-sm text-indigo-200">Experience</p>
                    <p className="text-white font-medium">{selectedJob.experience}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Job Description</h3>
                  <p className="text-slate-300 leading-relaxed">{selectedJob.description}</p>
                </div>

                {selectedJob.requirements && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Requirements</h3>
                    <ul className="list-disc list-inside text-slate-300 space-y-1">
                      {selectedJob.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all">
                    Apply Now
                  </button>
                  <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-indigo-400 hover:bg-white/10 transition-all">
                    <ShareIcon className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => toggleSaveJob(selectedJob.id)}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl text-indigo-400 hover:bg-white/10 transition-all"
                  >
                    {savedJobs.includes(selectedJob.id) ? (
                      <StarIconSolid className="h-5 w-5 text-yellow-400" />
                    ) : (
                      <StarIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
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
      `}</style>
    </div>
  );
}