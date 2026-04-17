import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusCircle, Briefcase, Users, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const { jobs, applications } = useJobs();
  const navigate = useNavigate();

  if (!user || user.role !== 'employer') {
    return (
      <div className="pt-32 min-h-screen text-center dark:bg-slate-950 dark:text-white">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <button onClick={() => navigate('/')} className="text-blue-600 hover:underline">Return Home</button>
      </div>
    );
  }

  const myJobs = jobs.filter(j => j.employerId === (user._id || user.id) || j.company === (user.companyName || user.company));

  
  // NEW: Calculate the total number of applicants across ALL of this employer's jobs
  const totalApplicants = myJobs.reduce((sum, job) => sum + (job.applicants || 0), 0);

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome, {user.company || 'Employer'}</h1>
            <p className="text-gray-500 dark:text-gray-400">Manage your job listings and applications.</p>
          </div>
          <Link 
            to="/recruiter/post-job" 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition"
          >
            <PlusCircle size={20} /> Post New Job
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg"><Briefcase size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Active Jobs</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{myJobs.length}</h3>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg"><Users size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Applicants</p>
                {/* NEW: Display the calculated total */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{totalApplicants}</h3>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Your Posted Jobs</h2>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
          {myJobs.length > 0 ? (
            <div className="divide-y divide-gray-100 dark:divide-slate-800">
              {myJobs.map(job => (
                <div key={job.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{job.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{job.location} • {job.type}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* NEW: Display individual applicant count for this job */}
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full">
                      {job.applicants || 0} Applicants
                    </span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-full">Active</span>
                    <Link to={`/jobs/${job.id}`} className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
                      <Eye size={20} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-gray-500 dark:text-gray-400">
              You haven't posted any jobs yet. Click "Post New Job" to get started!
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-12 mb-6">Recent Applications</h2>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
          {applications.length > 0 ? (
            <div className="divide-y divide-gray-100 dark:divide-slate-800">
              {applications.map(app => {
                 const jobTitle = app.jobId?.title || jobs.find(j => j._id === app.jobId || j.id === app.jobId)?.title;
                 return (
                <div key={app._id || app.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{app.applicantName}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Applied for: <span className="font-semibold text-gray-700 dark:text-gray-300">{jobTitle || 'Unknown'}</span></p>
                    <p className="text-xs text-gray-400 mt-1">Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${app.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30' : 'bg-blue-100 text-blue-700'}`}>
                      {app.status}
                    </span>
                    {app.resumeUrl && app.resumeUrl !== 'Not provided' ? (
                       <a 
                         href={app.resumeUrl.startsWith('http') ? app.resumeUrl : `http://localhost:5000${app.resumeUrl}`} 
                         target="_blank" 
                         rel="noreferrer"
                         className="flex items-center gap-1 bg-teal-100 hover:bg-teal-200 text-teal-700 px-3 py-1.5 rounded-lg text-sm font-semibold transition"
                       >
                         View Resume
                       </a>
                    ) : (
                       <span className="text-sm text-gray-400 italic">No Resume</span>
                    )}
                  </div>
                </div>
              )})}
            </div>
          ) : (
            <div className="p-10 text-center text-gray-500 dark:text-gray-400">
              No applications received yet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default EmployerDashboard;