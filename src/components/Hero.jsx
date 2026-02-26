import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext'; // 1. IMPORT THIS

const Hero = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // 2. GET CURRENT USER

  // 3. CREATE SMART ROUTING LOGIC
  const handlePostJobClick = () => {
    if (user && user.role === 'employer') {
      // If they are already an employer, go straight to posting!
      navigate('/recruiter/post-job');
    } else {
      // Otherwise, make them log in or register as an employer first
      navigate('/recruiter/login');
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 overflow-hidden bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute top-40 left-0 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full px-4 py-1.5 shadow-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-bold text-gray-700 dark:text-gray-300">New jobs posted today</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6"
        >
          Find your <span className="text-blue-600 dark:text-blue-500">dream job</span> <br />
          without the hassle.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto font-medium"
        >
          Connect with thousands of companies hiring now. Whether you're looking for remote work or a fresh start, we've got you covered.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto"
        >
          <button
            onClick={() => navigate('/jobs')}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20"
          >
            <Search size={20} />
            Find Jobs Now
          </button>

          {/* 4. ATTACH THE SMART CLICK HANDLER HERE */}
          <button
            onClick={handlePostJobClick}
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-gray-800 dark:text-white border-2 border-gray-200 dark:border-slate-700 rounded-full font-bold text-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition flex items-center justify-center gap-2"
          >
            Post a Job
            <ArrowRight size={20} />
          </button>
        </motion.div>

        {/* Dashboard Image */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="rounded-xl bg-gray-900 p-2 shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10">
            <div className="rounded-lg overflow-hidden bg-gray-800 aspect-[16/9] relative flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Job Dashboard Preview"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent flex items-end justify-center pb-10">
                <p className="text-white text-xl font-bold tracking-wide">Browse 10,000+ Active Listings</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;