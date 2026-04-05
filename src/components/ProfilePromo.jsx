import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, CheckCircle2, Upload, FileText, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: Upload, text: "Upload resume & get noticed" },
  { icon: FileText, text: "Apply to jobs in one click" },
  { icon: Star, text: "Get recommended jobs daily" },
  { icon: CheckCircle2, text: "Track all your applications" },
];

const ProfilePromo = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Don't show this section if user is already logged in
  if (user) return null;

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700" />

          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 px-8 md:px-16 py-14 md:py-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-white/20">
                <Zap size={14} className="text-yellow-300" />
                <span className="text-sm font-semibold text-white/90">Stand out from the crowd</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                Create Your Profile &<br className="hidden md:block" /> Get Discovered
              </h2>
              <p className="text-blue-100/80 text-base md:text-lg mb-8 max-w-lg mx-auto lg:mx-0">
                Join thousands of professionals who found their dream job through JobNova. Register today and let top employers find you.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/signup')}
                  className="px-8 py-3.5 bg-white text-blue-700 rounded-xl font-bold text-base hover:bg-blue-50 transition-all duration-300 shadow-lg shadow-black/10 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  Register Now
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => navigate('/recruiter/login')}
                  className="px-8 py-3.5 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-base hover:bg-white/20 backdrop-blur-sm transition-all duration-300 cursor-pointer"
                >
                  I'm an Employer
                </button>
              </div>
            </div>

            {/* Right Content - Feature List */}
            <div className="flex-shrink-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10 hover:bg-white/15 transition-colors"
                  >
                    <div className="p-2 bg-white/15 rounded-lg">
                      <feature.icon size={18} className="text-white" />
                    </div>
                    <span className="text-white/90 text-sm font-medium">{feature.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProfilePromo;
