import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RecruiterLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

const handleSubmit = (e) => {
    e.preventDefault();
    
    // Pass placeholder strings for name and company so it doesn't crash
    login({ 
      name: 'HR Manager', 
      email: email, 
      company: 'Welcome Back', 
      role: 'employer' 
    }); 
    
    navigate('/recruiter/dashboard'); 
  };
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-gray-50 dark:bg-slate-950 px-6 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 p-8">
        
        <div className="text-center mb-8">
          <div className="inline-flex bg-slate-900 dark:bg-white p-3 rounded-xl text-white dark:text-slate-900 shadow-lg mb-4">
            <Building2 size={28} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employer Portal</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-2">Sign in to manage your job listings.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white dark:text-white transition"
                placeholder="hr@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input 
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white dark:text-white transition"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Using a darker, more "corporate" button color here */}
          <button type="submit" className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100 text-white font-bold rounded-xl shadow-lg transition">
            Sign In to Dashboard
          </button>
        </form>

        <div className="mt-8 text-center text-gray-600 dark:text-slate-400">
          New company? <Link to="/recruiter/signup" className="text-slate-900 dark:text-white font-bold hover:underline">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default RecruiterLogin;