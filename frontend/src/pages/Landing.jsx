import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Brain, Briefcase, LineChart, ArrowRight, 
  Shield, Zap, Star, Users, Rocket, ChevronRight,
  CheckCircle, Award, Globe, Target,
  MessageSquare, Coffee
} from 'lucide-react';

export default function Landing() {
  const features = [
    {
      icon: <Brain className="w-6 h-6 text-indigo-400" />,
      title: "AI-Powered Analysis",
      description: "Advanced AI analyzes your resume for skills, keywords, and improvements",
      stats: "99% accuracy"
    },
    {
      icon: <Briefcase className="w-6 h-6 text-cyan-400" />,
      title: "Smart Job Matching",
      description: "Get personalized job recommendations based on your profile",
      stats: "10k+ jobs"
    },
    {
      icon: <LineChart className="w-6 h-6 text-emerald-400" />,
      title: "Track Progress",
      description: "Monitor your applications and career growth analytics",
      stats: "Real-time"
    },
    {
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      title: "Secure & Private",
      description: "Your data is encrypted and never shared without consent",
      stats: "256-bit"
    },
    {
      icon: <Target className="w-6 h-6 text-rose-400" />,
      title: "Skill Gap Analysis",
      description: "Identify missing skills for your dream job",
      stats: "AI-driven"
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-amber-400" />,
      title: "Interview Prep",
      description: "Practice with AI-powered mock interviews",
      stats: "Real-time feedback"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      content: "This platform helped me identify skill gaps and prepare for interviews. Landed my dream job at Google!",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      name: "Michael Chen",
      role: "Product Manager at Microsoft",
      content: "The AI resume analysis was spot-on. Got interview calls from top tech companies within weeks.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=2"
    },
    {
      name: "Priya Patel",
      role: "Data Scientist at Amazon",
      content: "Best career platform I've used. The job matching algorithm is incredibly accurate.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=3"
    }
  ];

  const stats = [
    { value: "50K+", label: "Active Users", icon: <Users className="w-5 h-5" /> },
    { value: "100K+", label: "Resumes Analyzed", icon: <Brain className="w-5 h-5" /> },
    { value: "95%", label: "Success Rate", icon: <Award className="w-5 h-5" /> },
    { value: "10K+", label: "Companies", icon: <Globe className="w-5 h-5" /> }
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Upload Resume",
      description: "Upload your resume in PDF, DOCX, or TXT format",
      icon: <Rocket className="w-8 h-8" />
    },
    {
      step: 2,
      title: "AI Analysis",
      description: "Our AI analyzes your skills, experience, and gaps",
      icon: <Brain className="w-8 h-8" />
    },
    {
      step: 3,
      title: "Get Insights",
      description: "Receive personalized recommendations and job matches",
      icon: <Target className="w-8 h-8" />
    },
    {
      step: 4,
      title: "Land Dream Job",
      description: "Apply with confidence and track your progress",
      icon: <Award className="w-8 h-8" />
    }
  ];

  // ✅ FIXED: Properly escaped SVG string without quotes issue
  const svgBackground = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {/* ✅ FIXED: Using style instead of className for background image */}
          <div 
            className="absolute top-0 left-0 w-full h-full opacity-20"
            style={{ backgroundImage: `url("${svgBackground}")` }}
          ></div>
          
          {/* Gradient orbs - FIXED: Added ease prop */}
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-20 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          />
          <motion.div 
            animate={{ 
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-indigo-500/30"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="text-sm text-slate-300">AI-Powered Career Platform</span>
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 ml-2" />
            <span className="text-sm text-slate-300">4.9/5 Rating</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Supercharge Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Career with AI
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto"
          >
            Upload your resume, get instant AI analysis, find matching jobs, and track your career growth - all in one place.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl text-white font-semibold flex items-center gap-2 mx-auto shadow-lg shadow-indigo-500/25 overflow-hidden"
              >
                <span className="relative z-10">Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-cyan-700"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>
            
            <Link to="/ai">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2"
              >
                Try AI Playground
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-indigo-500/50 transition-all"
              >
                <div className="flex justify-center text-indigo-400 mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-indigo-400 mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-indigo-400/50 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-indigo-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Four simple steps to accelerate your career
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector Line */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-indigo-500 to-transparent transform -translate-y-1/2" />
                )}
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-all text-center"
                >
                  <div className="relative inline-block">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-45">
                      <div className="transform -rotate-45 text-white">
                        {item.icon}
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-indigo-950/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Powerful Features
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Everything you need to land your dream job
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-all relative overflow-hidden"
              >
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <span className="text-xs font-medium text-indigo-400 bg-indigo-500/20 px-2 py-1 rounded-full">
                      {feature.stats}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Success Stories
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Join thousands of professionals who've transformed their careers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-indigo-500"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-xs text-indigo-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative p-12 rounded-3xl bg-gradient-to-br from-indigo-600/20 via-cyan-600/20 to-indigo-600/20 border border-indigo-500/30 overflow-hidden"
          >
            {/* Animated background */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(79,70,229,0.1),transparent_50%)]" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-30"
              />
            </div>

            <div className="relative z-10 text-center">
              <Zap className="w-16 h-16 text-indigo-400 mx-auto mb-4 animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Accelerate Your Career?
              </h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Join thousands of professionals who've found their dream jobs through SmartCareer
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl text-white font-semibold text-lg flex items-center gap-2 shadow-lg shadow-indigo-500/25"
                  >
                    Start Your Journey Today
                    <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </Link>
                
                <Link to="/resume">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white font-semibold text-lg hover:bg-white/10 transition-all"
                  >
                    Try Resume Analyzer
                  </motion.button>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-8 flex flex-wrap justify-center gap-6 items-center opacity-60">
                <span className="text-sm text-slate-400 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  No credit card required
                </span>
                <span className="text-sm text-slate-400 flex items-center gap-1">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  256-bit encryption
                </span>
                <span className="text-sm text-slate-400 flex items-center gap-1">
                  <Coffee className="w-4 h-4 text-amber-400" />
                  24/7 support
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}