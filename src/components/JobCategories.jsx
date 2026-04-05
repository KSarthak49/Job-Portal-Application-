import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Monitor, Palette, TrendingUp, Briefcase, Wifi,
  Building2, GraduationCap, Wrench, HeartPulse, Shield
} from 'lucide-react';

const categories = [
  { name: "Remote", icon: Wifi, color: "from-emerald-500 to-teal-600", bg: "bg-emerald-50 dark:bg-emerald-900/20", text: "text-emerald-600 dark:text-emerald-400", jobs: "1,200+" },
  { name: "Development", icon: Monitor, color: "from-blue-500 to-indigo-600", bg: "bg-blue-50 dark:bg-blue-900/20", text: "text-blue-600 dark:text-blue-400", jobs: "3,400+" },
  { name: "Design", icon: Palette, color: "from-pink-500 to-rose-600", bg: "bg-pink-50 dark:bg-pink-900/20", text: "text-pink-600 dark:text-pink-400", jobs: "1,800+" },
  { name: "Marketing", icon: TrendingUp, color: "from-orange-500 to-amber-600", bg: "bg-orange-50 dark:bg-orange-900/20", text: "text-orange-600 dark:text-orange-400", jobs: "950+" },
  { name: "Business", icon: Briefcase, color: "from-violet-500 to-purple-600", bg: "bg-violet-50 dark:bg-violet-900/20", text: "text-violet-600 dark:text-violet-400", jobs: "2,100+" },
  { name: "MNC", icon: Building2, color: "from-cyan-500 to-sky-600", bg: "bg-cyan-50 dark:bg-cyan-900/20", text: "text-cyan-600 dark:text-cyan-400", jobs: "4,500+" },
  { name: "Fresher", icon: GraduationCap, color: "from-lime-500 to-green-600", bg: "bg-lime-50 dark:bg-lime-900/20", text: "text-lime-600 dark:text-lime-400", jobs: "2,800+" },
  { name: "Engineering", icon: Wrench, color: "from-slate-500 to-gray-600", bg: "bg-slate-100 dark:bg-slate-800/50", text: "text-slate-600 dark:text-slate-400", jobs: "1,600+" },
  { name: "Healthcare", icon: HeartPulse, color: "from-red-500 to-rose-600", bg: "bg-red-50 dark:bg-red-900/20", text: "text-red-600 dark:text-red-400", jobs: "720+" },
  { name: "Security", icon: Shield, color: "from-yellow-500 to-amber-600", bg: "bg-yellow-50 dark:bg-yellow-900/20", text: "text-yellow-600 dark:text-yellow-400", jobs: "540+" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const JobCategories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/jobs?q=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3 block"
          >
            Explore by Category
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white"
          >
            Popular Job Categories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-slate-400 mt-3 max-w-lg mx-auto"
          >
            Browse jobs by category to find the one that fits your expertise and career goals.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              variants={item}
              onClick={() => handleCategoryClick(cat.name)}
              className={`group relative flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 dark:border-slate-800 ${cat.bg} hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300 rounded-2xl`} />

              <div className={`relative p-3 rounded-xl ${cat.bg} ${cat.text} group-hover:scale-110 transition-transform duration-300`}>
                <cat.icon size={24} strokeWidth={1.8} />
              </div>
              <div className="relative text-center">
                <p className="font-bold text-sm text-gray-800 dark:text-white">{cat.name}</p>
                <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{cat.jobs} jobs</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default JobCategories;
