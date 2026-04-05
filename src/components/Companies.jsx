import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Users, ArrowUpRight } from 'lucide-react';

const companies = [
  {
    name: "Google",
    logo: "https://ui-avatars.com/api/?name=Google&background=4285F4&color=fff&bold=true&size=64",
    rating: 4.5,
    reviews: "12K",
    type: "Internet & Tech",
    location: "Mountain View, CA",
    openJobs: 240,
  },
  {
    name: "Microsoft",
    logo: "https://ui-avatars.com/api/?name=Microsoft&background=00A4EF&color=fff&bold=true&size=64",
    rating: 4.3,
    reviews: "9.5K",
    type: "Software & Cloud",
    location: "Redmond, WA",
    openJobs: 185,
  },
  {
    name: "Amazon",
    logo: "https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff&bold=true&size=64",
    rating: 4.1,
    reviews: "15K",
    type: "E-Commerce & AWS",
    location: "Seattle, WA",
    openJobs: 320,
  },
  {
    name: "Meta",
    logo: "https://ui-avatars.com/api/?name=Meta&background=0668E1&color=fff&bold=true&size=64",
    rating: 4.2,
    reviews: "7.8K",
    type: "Social & VR",
    location: "Menlo Park, CA",
    openJobs: 150,
  },
  {
    name: "Apple",
    logo: "https://ui-avatars.com/api/?name=Apple&background=333333&color=fff&bold=true&size=64",
    rating: 4.6,
    reviews: "11K",
    type: "Consumer Tech",
    location: "Cupertino, CA",
    openJobs: 198,
  },
  {
    name: "Netflix",
    logo: "https://ui-avatars.com/api/?name=Netflix&background=E50914&color=fff&bold=true&size=64",
    rating: 4.4,
    reviews: "3.2K",
    type: "Entertainment",
    location: "Los Gatos, CA",
    openJobs: 72,
  },
  {
    name: "Spotify",
    logo: "https://ui-avatars.com/api/?name=Spotify&background=1DB954&color=fff&bold=true&size=64",
    rating: 4.3,
    reviews: "2.1K",
    type: "Music & Tech",
    location: "Stockholm, SE",
    openJobs: 95,
  },
  {
    name: "Stripe",
    logo: "https://ui-avatars.com/api/?name=Stripe&background=635BFF&color=fff&bold=true&size=64",
    rating: 4.7,
    reviews: "1.8K",
    type: "Fintech",
    location: "San Francisco, CA",
    openJobs: 110,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const Companies = () => {
  return (
    <section className="py-16 md:py-20 bg-gray-50 dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3 block"
          >
            Top Employers
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white"
          >
            Top Companies Hiring Now
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-slate-400 mt-3 max-w-lg mx-auto"
          >
            Explore jobs at the world&apos;s most innovative companies.
          </motion.p>
        </div>

        {/* Companies Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {companies.map((company) => (
            <motion.div
              key={company.name}
              variants={item}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-6 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/[0.03] group-hover:to-purple-500/[0.03] transition-all duration-300 rounded-2xl" />

              <div className="relative z-10">
                {/* Logo & External Link */}
                <div className="flex justify-between items-start mb-4">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-14 h-14 rounded-xl object-cover border border-gray-100 dark:border-slate-700 shadow-sm"
                  />
                  <div className="p-2 rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-400 dark:text-slate-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                {/* Company Name & Type */}
                <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {company.name}
                </h3>
                <p className="text-xs text-gray-400 dark:text-slate-500 font-medium mt-0.5">{company.type}</p>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mt-3">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-gray-800 dark:text-white">{company.rating}</span>
                  <span className="text-xs text-gray-400 dark:text-slate-500">({company.reviews} reviews)</span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400 dark:text-slate-500">
                  <MapPin size={12} />
                  {company.location}
                </div>

                {/* Open Jobs Badge */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400">
                    <Users size={13} />
                    <span className="font-semibold">{company.openJobs}</span> open jobs
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    View →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Companies;