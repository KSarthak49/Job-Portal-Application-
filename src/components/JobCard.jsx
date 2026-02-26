import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign } from 'lucide-react';

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/jobs/${job.id}`)}
      className="group bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
    >
      {/* Header: Logo, Title, Company, Type */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <img 
            src={job.logo} 
            alt={job.company} 
            className="w-12 h-12 rounded-lg object-cover bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700"
          />
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
              {job.title}
            </h3>
            <p className="text-gray-500 dark:text-slate-400 text-sm">{job.company}</p>
          </div>
        </div>
        <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/30">
          {job.type}
        </span>
      </div>

      {/* Meta Info: Location, Salary, Posted Date */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-slate-400 mb-6">
        <div className="flex items-center gap-1.5">
          <MapPin size={16} className="text-gray-400 dark:text-slate-500" />
          {job.location}
        </div>
        <div className="flex items-center gap-1.5">
          <DollarSign size={16} className="text-gray-400 dark:text-slate-500" />
          {job.salary}
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={16} className="text-gray-400 dark:text-slate-500" />
          {job.posted}
        </div>
      </div>

      {/* Footer: Category & Call to Action */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-slate-800">
         <span className="px-3 py-1 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 text-xs font-medium rounded-md">
            {job.category}
         </span>
         <button className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline flex items-center gap-1">
            View Details
         </button>
      </div>
    </div>
  );
};

export default JobCard;