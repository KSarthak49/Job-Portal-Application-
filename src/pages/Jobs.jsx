import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Briefcase, DollarSign } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';

const Jobs = () => {
  const { jobs } = useJobs();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedSalary, setSelectedSalary] = useState("All");

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || job.category === selectedCategory;
    const matchesType = selectedType === "All" || job.type === selectedType;

    let matchesSalary = true;
    if (selectedSalary !== "All") {
      const match = job.salary.match(/\$(\d+)k/);
      const minSalary = match ? parseInt(match[1]) * 1000 : 0;
      if (selectedSalary === "Under $50k") matchesSalary = minSalary < 50000;
      else if (selectedSalary === "$50k - $100k") matchesSalary = minSalary >= 50000 && minSalary <= 100000;
      else if (selectedSalary === "Over $100k") matchesSalary = minSalary > 100000;
    }

    return matchesSearch && matchesCategory && matchesType && matchesSalary;
  });

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Hero Search Section - Modern Glassmorphic Look */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 pb-20 pt-16 rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-10 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-md">
            Find Your Dream Role
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Discover thousands of opportunities worldwide. Your next big career move starts right here.
          </p>

          {/* Search Bar - Floating Glassmorphic */}
          <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-md p-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 flex flex-col md:flex-row gap-3">
             <div className="relative flex-grow">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 md:text-white/70" size={20} />
               <input
                 type="text"
                 placeholder="Job title, keywords, or company..."
                 className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 md:bg-transparent md:dark:bg-transparent md:text-white rounded-xl placeholder-gray-500 md:placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             <button className="bg-white text-blue-700 hover:bg-gray-100 dark:bg-slate-800 dark:text-blue-400 py-4 px-8 rounded-xl font-bold transition-all shadow-md active:scale-95 duration-200">
                Search Jobs
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar - Polished Glassmorphic Filters */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 h-fit lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-8 text-gray-900 dark:text-white font-bold text-xl pb-4 border-b border-gray-100 dark:border-slate-800">
              <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                <Filter size={20} />
              </div>
              Filters
            </div>

            <div className="mb-8">
              <h4 className="font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                 <Briefcase size={16} className="text-gray-400" />
                 Category
              </h4>
              <div className="space-y-3">
                {["All", "Development", "Design", "Marketing", "Business"].map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <div className="relative flex items-center justify-center w-5 h-5 rounded border border-gray-300 dark:border-slate-600 group-hover:border-blue-500">
                        <input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} className="peer opacity-0 absolute w-full h-full cursor-pointer" />
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm scale-0 peer-checked:scale-100 transition-transform"></div>
                    </div>
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h4 className="font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                 <MapPin size={16} className="text-gray-400" />
                 Job Type
              </h4>
              <div className="space-y-3">
                {["All", "Full-time", "Part-time", "Contract", "Freelance"].map(type => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer group text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                     <div className="relative flex items-center justify-center w-5 h-5 rounded border border-gray-300 dark:border-slate-600 group-hover:border-blue-500">
                        <input type="radio" name="type" checked={selectedType === type} onChange={() => setSelectedType(type)} className="peer opacity-0 absolute w-full h-full cursor-pointer" />
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm scale-0 peer-checked:scale-100 transition-transform"></div>
                    </div>
                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                 <DollarSign size={16} className="text-gray-400" />
                 Salary Range
              </h4>
              <div className="space-y-3">
                {["All", "Under $50k", "$50k - $100k", "Over $100k"].map(sal => (
                  <label key={sal} className="flex items-center gap-3 cursor-pointer group text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                     <div className="relative flex items-center justify-center w-5 h-5 rounded border border-gray-300 dark:border-slate-600 group-hover:border-blue-500">
                        <input type="radio" name="salary" checked={selectedSalary === sal} onChange={() => setSelectedSalary(sal)} className="peer opacity-0 absolute w-full h-full cursor-pointer" />
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm scale-0 peer-checked:scale-100 transition-transform"></div>
                     </div>
                    {sal}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Job List */}
          <div className="lg:col-span-3 space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
              <h2 className="font-bold text-xl text-gray-800 dark:text-white">
                 <span className="text-blue-600">{filteredJobs.length}</span> Jobs Found
              </h2>
              <div className="text-gray-500 text-sm mt-3 sm:mt-0 flex items-center gap-2">
                 Sort by: 
                 <select className="bg-transparent border-none font-semibold text-gray-900 dark:text-white focus:ring-0 cursor-pointer">
                    <option>Most Relevant</option>
                    <option>Newest</option>
                    <option>Highest Paid</option>
                 </select>
              </div>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="grid gap-5">
                {filteredJobs.map(job => (
                   <div key={job.id} className="transform transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                      <JobCard job={job} />
                   </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-gray-300 dark:border-slate-700 shadow-sm">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-slate-800 mb-4">
                   <Search size={28} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">No jobs matched</h3>
                <p className="text-gray-500 dark:text-slate-400 text-lg max-w-md mx-auto">
                    Try adjusting your search or filters to find what you're looking for.
                </p>
                <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedType('All'); setSelectedSalary('All'); }} className="mt-6 px-6 py-2 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full font-medium hover:bg-blue-100 dark:hover:bg-slate-700 transition">
                   Clear all filters
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Jobs;