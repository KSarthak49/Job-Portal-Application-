import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Zap, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: 'Alex Developer', email: email });
    navigate(from); 
  };

  return (
    <div className="min-h-screen flex text-gray-900 dark:text-white bg-white dark:bg-slate-950">
      
      {/* Left Column: Visual Area (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center">
         {/* Animated ambient background */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 px-16 max-w-2xl text-white">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 font-medium text-sm">
             <Zap size={16} className="text-yellow-400" /> Supercharge your career
           </div>
           <h1 className="text-5xl font-bold mb-6 leading-tight">
             Your next big opportunity <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">is waiting for you.</span>
           </h1>
           <p className="text-xl text-slate-300 mb-12">
             Join thousands of professionals finding remote and flexible roles at top companies worldwide.
           </p>

           <div className="grid grid-cols-2 gap-6 bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">10k+</h3>
                <p className="text-slate-400 text-sm">Active Jobs</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">98%</h3>
                <p className="text-slate-400 text-sm">Placement Rate</p>
              </div>
           </div>
        </div>
      </div>

      {/* Right Column: Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relativ lg:-ml-6 z-20">
         <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white transition group font-medium">
             <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to home
         </Link>

        <div className="w-full max-w-md">
          {/* Mobile Header (Only visible on small screens) */}
          <div className="lg:hidden text-center mb-10 mt-12 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl relative overflow-hidden text-white shadow-xl">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 blur-2xl rounded-full"></div>
             <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
             <p className="text-blue-100 opacity-90">Ready to find your dream job?</p>
          </div>

          <div className="hidden lg:block mb-10">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">Log in to continue your journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className="text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition" size={20} />
                </div>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/50 dark:focus:ring-blue-500/50 focus:border-blue-600 dark:focus:border-blue-500 dark:text-white transition-all shadow-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
               <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
                 <a href="#" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 transition">Forgot password?</a>
               </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className="text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition" size={20} />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-600/50 dark:focus:ring-blue-500/50 focus:border-blue-600 dark:focus:border-blue-500 dark:text-white transition-all shadow-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(59,130,246,0.3)] transform hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-blue-500/40"
            >
              Sign In
            </button>
          </form>

          <div className="mt-10 text-center text-gray-600 dark:text-slate-400">
            Don't have an account? <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline transition">Sign up for free</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;