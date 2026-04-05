import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Building2, Briefcase, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RecruiterLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ 
      name: 'HR Manager', 
      email: email, 
      company: 'Welcome Back', 
      role: 'employer' 
    }); 
    navigate('/recruiter/dashboard'); 
  };

  return (
    <div className="min-h-screen flex text-gray-900 dark:text-white bg-gray-50 dark:bg-[#0B1120]">
      
      {/* Left Column: Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative z-20">
         <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white transition group font-medium">
             <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
         </Link>

        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-10 mt-12 bg-slate-900 dark:bg-slate-800 p-8 rounded-3xl relative overflow-hidden text-white shadow-xl">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-500/20 blur-2xl rounded-full"></div>
             <Building2 size={32} className="mx-auto mb-4 text-teal-400" />
             <h1 className="text-3xl font-bold mb-2">Employer Portal</h1>
             <p className="text-slate-300 opacity-90">Sign in to manage your talent.</p>
          </div>

          <div className="hidden lg:flex items-center gap-3 mb-8">
             <div className="w-12 h-12 bg-slate-900 dark:bg-teal-500/10 flex items-center justify-center rounded-xl shadow-sm border border-slate-800 dark:border-teal-500/20">
                <Building2 size={24} className="text-white dark:text-teal-400" />
             </div>
             <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">Employer Portal</div>
          </div>

          <div className="hidden lg:block mb-10">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">Sign in to manage your job listings.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
             <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Work Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input 
                  type="email" 
                  required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm"
                  placeholder="hr@company.com"
                />
              </div>
            </div>

            <div>
               <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
                 <a href="#" className="text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 transition">Forgot password?</a>
               </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input 
                  type="password" 
                  required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 mt-2 bg-slate-900 hover:bg-slate-800 dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-900 text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(15,23,42,0.2)] dark:shadow-[0_8px_30px_rgba(20,184,166,0.2)] transform hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-slate-500/40 dark:focus:ring-teal-500/40"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-10 text-center text-gray-600 dark:text-slate-400">
            New company? <Link to="/recruiter/signup" className="text-slate-900 dark:text-white font-bold hover:underline transition">Register here</Link>
          </div>
        </div>
      </div>

      {/* Right Column: Visual Area */}
      <div className="hidden lg:flex w-1/2 relative bg-[#0B1120] border-l border-slate-800 overflow-hidden items-center justify-center">
         {/* Grid Pattern Background */}
         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] mix-blend-overlay"></div>
         
         {/* Animated ambient background */}
        <div className="absolute top-[20%] left-[20%] w-[30rem] h-[30rem] bg-teal-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[30rem] h-[30rem] bg-emerald-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 px-16 max-w-xl text-white">
           <h1 className="text-4xl font-bold mb-6 leading-tight">
             Hire the best talent,<br/>
             <span className="text-teal-400">faster than ever.</span>
           </h1>
           <p className="text-xl text-slate-400 mb-12">
             Our platform connects you with active job seekers specifically looking for their next great opportunity.
           </p>

           <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-2xl relative">
              <div className="absolute -left-4 -top-4 w-12 h-12 bg-teal-500 rounded-xl shadow-lg flex items-center justify-center">
                  <Briefcase size={24} className="text-white" />
              </div>
              <p className="text-slate-300 italic pt-2">
                 "We made our most crucial engineering hire within 48 hours of posting on this platform. The quality of candidates is unmatched."
              </p>
              <div className="mt-4 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-slate-700 shrink-0"></div>
                 <div>
                    <h5 className="font-bold text-white text-sm">Sarah Jenkins</h5>
                    <p className="text-slate-500 text-xs text-uppercase">VP of Engineering at TechFlow</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
      
    </div>
  );
};

export default RecruiterLogin;