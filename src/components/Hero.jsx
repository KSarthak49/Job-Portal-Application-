import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, TrendingUp, Users, Building2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const trendingSearches = [
  "React Developer",
  "Data Analyst",
  "Product Manager",
  "UI/UX Designer",
  "DevOps Engineer",
  "Marketing Manager",
];

const quickStats = [
  { icon: Briefcase, value: "10K+", label: "Active Jobs" },
  { icon: Building2, value: "5K+", label: "Companies" },
  { icon: Users, value: "50K+", label: "Candidates" },
  { icon: TrendingUp, value: "98%", label: "Success Rate" },
];

const Hero = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(keyword)}&loc=${encodeURIComponent(location)}`);
  };

  const handleTrendingClick = (term) => {
    setKeyword(term);
    navigate(`/jobs?q=${encodeURIComponent(term)}`);
  };

  return (
    <section className="relative pt-28 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-purple-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-[10%] w-80 h-80 bg-blue-400/15 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-60 left-[5%] w-64 h-64 bg-purple-400/15 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-10 right-[20%] w-48 h-48 bg-emerald-400/10 dark:bg-emerald-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
          backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200/80 dark:border-slate-700 rounded-full px-5 py-2 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">2,345 new jobs posted today</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-center text-gray-900 dark:text-white leading-tight mb-4"
        >
          Find Your <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">Dream Career</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-center text-base md:text-lg text-gray-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto"
        >
          Search across thousands of jobs from top companies. Your perfect role is just a search away.
        </motion.p>

        {/* ── Big Search Bar (Naukri Style) ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="max-w-4xl mx-auto"
        >
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row items-stretch bg-white dark:bg-slate-800/90 rounded-2xl shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 border border-gray-200/80 dark:border-slate-700 p-2 gap-2 backdrop-blur-sm">

              {/* Keyword Input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-700/50 border border-transparent focus-within:border-blue-500/50 focus-within:bg-white dark:focus-within:bg-slate-700 transition-all">
                <Search size={20} className="text-gray-400 dark:text-slate-500 shrink-0" />
                <input
                  id="hero-keyword-input"
                  type="text"
                  placeholder="Job title, skills, or company"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full bg-transparent text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none text-sm md:text-base font-medium"
                />
              </div>

              {/* Separator (desktop only) */}
              <div className="hidden md:block w-px bg-gray-200 dark:bg-slate-600 self-stretch my-2" />

              {/* Location Input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-700/50 border border-transparent focus-within:border-blue-500/50 focus-within:bg-white dark:focus-within:bg-slate-700 transition-all">
                <MapPin size={20} className="text-gray-400 dark:text-slate-500 shrink-0" />
                <input
                  id="hero-location-input"
                  type="text"
                  placeholder="City, state, or remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none text-sm md:text-base font-medium"
                />
              </div>

              {/* Search Button */}
              <button
                id="hero-search-btn"
                type="submit"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold text-base shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Search size={18} />
                Search
              </button>
            </div>
          </form>

          {/* Trending Searches */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 mt-5 justify-center"
          >
            <span className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">Trending:</span>
            {trendingSearches.map((term) => (
              <button
                key={term}
                onClick={() => handleTrendingClick(term)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/70 dark:bg-slate-800/70 border border-gray-200/80 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 font-medium cursor-pointer backdrop-blur-sm"
              >
                {term}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto"
        >
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="text-center p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-sm border border-gray-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-slate-600 transition-all group"
            >
              <div className="flex justify-center mb-2">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <stat.icon size={20} />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs font-medium text-gray-500 dark:text-slate-400 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;