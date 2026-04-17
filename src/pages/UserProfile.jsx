import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { User, FileText, CheckCircle, Clock } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';

const UserProfile = () => {
    const { user, updateProfile } = useAuth();
    const { applications, jobs } = useJobs();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        title: user?.title || '',
        resumeUrl: user?.resumeUrl || '',
        coverLetter: user?.coverLetter || ''
    });
    const [resumeFile, setResumeFile] = useState(null);
    const [isSaved, setIsSaved] = useState(false);


    if (!user || user.role !== 'seeker') {
        return <Navigate to="/" />;
    }

    // Get user's applications
    const myApplications = applications.filter(app => app.userId === (user.id || user.email));

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResumeFile(e.target.files[0]);
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        
        let finalResumeUrl = formData.resumeUrl;

        // Upload file if selected
        if (resumeFile) {
            const data = new FormData();
            data.append('resume', resumeFile);
            
            try {
               const res = await fetch('/api/applications/upload-resume', {
                   method: 'POST',
                   headers: {
                       'x-auth-token': localStorage.getItem('jobnova_token')
                   },
                   body: data
               });
               const json = await res.json();
               if(res.ok) {
                   finalResumeUrl = json.resumeUrl;
               } else {
                   alert("Failed to upload resume");
                   return;
               }
            } catch (err) {
               console.error("Upload error", err);
            }
        }

        updateProfile({ ...formData, resumeUrl: finalResumeUrl });
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    return (
        <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Profile Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                                <User size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Profile Settings</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Professional Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="e.g. Frontend Developer"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Resume File (PDF/Word)</label>
                                <input
                                    type="file"
                                    name="resume"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleFileChange}
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                />
                                {user?.resumeUrl && <p className="text-sm text-green-600 mt-2">Current Resume: <a href={`http://localhost:5000${user.resumeUrl}`} target="_blank" rel="noreferrer" className="underline">View File</a></p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Default Cover Letter</label>
                                <textarea
                                    name="coverLetter"
                                    rows="4"
                                    value={formData.coverLetter}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition"
                            >
                                {isSaved ? 'Saved!' : 'Save Profile'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Applications List */}
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Applications</h2>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        {myApplications.length > 0 ? (
                            <div className="divide-y divide-gray-100 dark:divide-slate-800">
                                {myApplications.map(app => {
                                    const job = app.jobId || jobs.find(j => j._id === app.jobId);
                                    return (
                                        <div key={app.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition">
                                            <div className="flex gap-4 items-center">
                                                <div className="p-3 bg-gray-100 dark:bg-slate-800 rounded-lg hidden sm:block">
                                                    <FileText className="text-gray-500 dark:text-gray-400" size={24} />
                                                </div>
                                                <div>
                                                    <Link to={`/jobs/${job?.id}`} className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition">
                                                        {job?.title || 'Unknown Job'}
                                                    </Link>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{job?.company || 'Unknown Company'} • Applied on {new Date(app.appliedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {app.status === 'Pending' && <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full"><Clock size={12} /> Pending</span>}
                                                {app.status === 'Reviewed' && <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full"><CheckCircle size={12} /> Reviewed</span>}
                                                {app.status === 'Accepted' && <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full"><CheckCircle size={12} /> Accepted</span>}
                                                {app.status === 'Rejected' && <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full">Rejected</span>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-10 text-center text-gray-500 dark:text-gray-400">
                                You haven't applied to any jobs yet. <Link to="/jobs" className="text-blue-600 hover:underline">Browse jobs</Link>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserProfile;
