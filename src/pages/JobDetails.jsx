import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Briefcase, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext'; // Import the dynamic Job Context

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Get the jobs list and the apply function from our context
  const { jobs, applyForJob, applications } = useJobs();

  const [isApplied, setIsApplied] = useState(false);

  // Derive job directly during render instead of effect to avoid cascading updates
  const job = jobs.find(j => j.id === parseInt(id) || j.id?.toString() === id || j._id?.toString() === id);

  useEffect(() => {
    if (user && job) {
      const alreadyApplied = applications.some(app =>
        (app.jobId === job._id || app.jobId?._id === job._id) &&
        (app.userId === user._id || app.userId === user.id)
      );
      if (alreadyApplied) setIsApplied(true);
    }
  }, [id, jobs, user, applications]);

  const handleApply = () => {
    // 1. Check if user is logged in
    if (!user) {
      // If not logged in, redirect to login and pass this page's URL to return later
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }

    // NEW: Check if profile has minimum requirements (e.g., resume or name at least)
    if (!user.name || (!user.resumeUrl && !user.resume)) {
      alert("Please update your profile with your name and upload a resume before applying.");
      navigate('/profile');
      return;
    }

    const formData = new FormData();
    formData.append('applicantName', user.name);
    if(user.coverLetter) {
        formData.append('coverLetter', user.coverLetter);
    }

    applyForJob(job._id || job.id, formData)
        .then(() => {
            setIsApplied(true);
            setTimeout(() => {
              navigate('/jobs');
            }, 2000);
        })
        .catch(err => {
            alert("Failed to apply: " + err.message);
        });
  };

  if (!job) return <div className="pt-32 pb-20 text-center min-h-screen dark:bg-slate-950 dark:text-white">Loading job details...</div>;

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">

      {/* Success Modal (The "Applied Box") */}
      {isApplied && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl text-center transform scale-100 animate-in fade-in zoom-in duration-300 border border-gray-100 dark:border-slate-700">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Application Sent!</h3>
            <p className="text-gray-500 dark:text-gray-400">Good luck! Redirecting you back to jobs...</p>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6">

        {/* Back Button */}
        <button
          onClick={() => navigate('/jobs')}
          className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition font-medium"
        >
          <ArrowLeft size={20} /> Back to Jobs
        </button>

        {/* Job Header */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 mb-8 transition-colors duration-300">
          <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
            <div className="flex gap-5">
              <img
                src={job.logo}
                alt={job.company}
                className="w-20 h-20 rounded-xl object-cover bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{job.title}</h1>
                <div className="flex items-center gap-2 text-lg text-gray-500 dark:text-gray-400 font-medium">
                  {job.company} • <span className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full text-sm border border-blue-100 dark:border-blue-900/30">{job.type}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleApply}
              disabled={isApplied}
              className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isApplied ? (
                <><CheckCircle size={20} /> Applied</>
              ) : (
                'Apply Now'
              )}
            </button>
          </div>

          <hr className="my-6 border-gray-100 dark:border-slate-800" />

          {/* Job Meta Data */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-500 dark:text-gray-400">Location</span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <MapPin size={18} className="text-blue-600 dark:text-blue-400" /> {job.location}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-500 dark:text-gray-400">Salary</span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign size={18} className="text-green-600 dark:text-green-400" /> {job.salary}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-500 dark:text-gray-400">Posted</span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Clock size={18} className="text-purple-600 dark:text-purple-400" /> {job.posted}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-500 dark:text-gray-400">Experience</span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Briefcase size={18} className="text-orange-600 dark:text-orange-400" /> 2+ Years
              </span>
            </div>
          </div>
        </div>

        {/* Job Description Content */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Job Description</h3>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                We are looking for a talented <span className="font-semibold text-gray-900 dark:text-gray-200">{job.title}</span> to join our dynamic team at <span className="font-semibold text-gray-900 dark:text-gray-200">{job.company}</span>.
                In this role, you will be responsible for developing and maintaining high-quality solutions.
                You will work closely with cross-functional teams to define, design, and ship new features that impact thousands of users globally.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Key Responsibilities</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-slate-400">
                <li>Design and build advanced applications and features for the platform.</li>
                <li>Collaborate with cross-functional teams to define, design, and ship new products.</li>
                <li>Unit-test code for robustness, including edge cases, usability, and general reliability.</li>
                <li>Work on bug fixing and improving overall application performance.</li>
                <li>Continuously discover, evaluate, and implement new technologies to maximize efficiency.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Requirements</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-slate-400">
                <li>BS/MS degree in Computer Science, Engineering, Business, or a related subject.</li>
                <li>Proven industry experience and solid understanding of the full project development life cycle.</li>
                <li>Experience with modern tools, third-party libraries, and APIs.</li>
                <li>Strong communication skills and ability to work in a fast-paced environment.</li>
              </ul>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-blue-50 dark:bg-slate-900/50 p-6 rounded-xl border border-blue-100 dark:border-slate-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">About {job.company}</h4>
              <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                A leading organization in the <span className="font-medium text-gray-800 dark:text-gray-200">{job.category}</span> industry, committed to innovation, excellence, and a healthy work-life balance.
              </p>
              <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline">Visit Website</a>
            </div>

            <div className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl border border-gray-200 dark:border-slate-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Share this job</h4>
              <div className="flex gap-3 mt-3">
                <button className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-2 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition">Copy Link</button>
                <button className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 py-2 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition">Email</button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default JobDetails;