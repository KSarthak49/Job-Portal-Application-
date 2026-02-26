import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Shield, Trash2, Users, Briefcase, FileText } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useAuth();
    const { jobs, applications, deleteJob } = useJobs();

    // Basic mock users list (in a real app, from backend)
    const [users, setUsers] = useState([
        { email: 'seeker@test.com', role: 'seeker' },
        { email: 'employer@test.com', role: 'employer' },
    ]);

    if (!user || user.role !== 'admin') {
        return (
            <div className="pt-32 min-h-screen text-center dark:bg-slate-950 dark:text-white">
                <h2 className="text-2xl font-bold mb-4 flex justify-center items-center gap-2 text-red-500"><Shield /> Access Denied</h2>
                <p>You must be an administrator to view this page.</p>
                <p className="mt-4 text-sm text-gray-500">(For demo: login as admin@jobnova.com / admin)</p>
            </div>
        );
    }

    const handleDeleteJob = (id) => {
        if (window.confirm('Are you sure you want to delete this job? This will also delete related applications.')) {
            deleteJob(id);
        }
    };

    const handleDeleteUser = (email) => {
        if (window.confirm('Delete this user?')) {
            setUsers(users.filter(u => u.email !== email));
        }
    };

    return (
        <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center gap-3 mb-10">
                    <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl">
                        <Shield size={28} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400">Manage platform data globally.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg"><Briefcase size={24} /></div>
                        <div><p className="text-sm text-gray-500">Total Jobs</p><h3 className="text-2xl font-bold dark:text-white">{jobs.length}</h3></div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg"><Users size={24} /></div>
                        <div><p className="text-sm text-gray-500">Total Users</p><h3 className="text-2xl font-bold dark:text-white">{users.length + 1}</h3></div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg"><FileText size={24} /></div>
                        <div><p className="text-sm text-gray-500">Applications</p><h3 className="text-2xl font-bold dark:text-white">{applications.length}</h3></div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Manage Jobs */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-slate-800">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Jobs</h2>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                            {jobs.map(job => (
                                <div key={job.id} className="p-4 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">{job.title}</h3>
                                        <p className="text-xs text-gray-500">{job.company}</p>
                                    </div>
                                    <button onClick={() => handleDeleteJob(job.id)} className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Manage Users */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-slate-800">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Users</h2>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                            {users.map(u => (
                                <div key={u.email} className="p-4 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">{u.email}</h3>
                                        <p className="text-xs text-gray-500 capitalize">{u.role}</p>
                                    </div>
                                    <button onClick={() => handleDeleteUser(u.email)} className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
// Need to add FileText import above if using it. I'll just change it to Briefcase or remove FileText import if not needed.
// Actually let's just make sure FileText is imported from lucide-react.
