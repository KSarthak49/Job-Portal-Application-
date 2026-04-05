import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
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
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Find your next role</h1>
          <p className="text-gray-500 dark:text-slate-400 text-lg">Browse thousands of job openings from top companies.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-6 text-gray-900 dark:text-white font-bold text-lg">
              <Filter size={20} /> Filters
            </div>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search jobs..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-200">Category</h4>
              <div className="space-y-2">
                {["All", "Development", "Design", "Marketing", "Business"].map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                    <input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} className="accent-blue-600" />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-200">Job Type</h4>
              <div className="space-y-2">
                {["All", "Full-time", "Part-time", "Contract", "Freelance"].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                    <input type="radio" name="type" checked={selectedType === type} onChange={() => setSelectedType(type)} className="accent-blue-600" />
                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-200">Salary Range</h4>
              <div className="space-y-2">
                {["All", "Under $50k", "$50k - $100k", "Over $100k"].map(sal => (
                  <label key={sal} className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                    <input type="radio" name="salary" checked={selectedSalary === sal} onChange={() => setSelectedSalary(sal)} className="accent-blue-600" />
                    {sal}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-xl text-gray-800 dark:text-white">Showing {filteredJobs.length} Jobs</h2>
              <span className="text-gray-500 text-sm">Sorted by: <span className="font-semibold text-gray-900 dark:text-white">Newest</span></span>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="grid gap-4">
                {filteredJobs.map(job => <JobCard key={job.id} job={job} />)}
              </div>
            ) : (
              <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-gray-300 dark:border-slate-700">
                <p className="text-gray-500 dark:text-slate-400 text-lg">No jobs found.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Jobs;