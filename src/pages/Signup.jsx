import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Rocket, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: name, email: email });
    navigate('/jobs'); 
  };

  return (
    <div className="min-h-screen flex text-gray-900 dark:text-white bg-white dark:bg-slate-950">
      
      {/* Left Column: Visual Area */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center">
         {/* Animated ambient background */}
        <div className="absolute top-[10%] left-[10%] w-[40rem] h-[40rem] bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[40rem] h-[40rem] bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 px-16 max-w-2xl text-white">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 font-medium text-sm">
             <Rocket size={16} className="text-pink-400" /> Start your journey
           </div>
           <h1 className="text-5xl font-bold mb-6 leading-tight">
             Unlock world-class <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">career opportunities.</span>
           </h1>
           <p className="text-xl text-slate-300 mb-12">
             Create an account to track your applications, manage your profile, and receive personalized job alerts.
           </p>

           <div className="space-y-6">
              {[
                  { title: "Personalized Matches", desc: "Get job recommendations tailored to your skills and preferences." },
                  { title: "One-Click Apply", desc: "Save your resume and apply to jobs in seconds." },
              ].map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-2xl">
                     <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-indigo-300 font-bold">
                        {i + 1}
                     </div>
                     <div>
                        <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                        <p className="text-slate-400 text-sm">{feature.desc}</p>
                     </div>
                  </div>
              ))}
           </div>
        </div>
      </div>

      {/* Right Column: Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relativ lg:-ml-6 z-20">
         <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white transition group font-medium">
             <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to home
         </Link>

        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-10 mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-3xl relative overflow-hidden text-white shadow-xl">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 blur-2xl rounded-full"></div>
             <h1 className="text-3xl font-bold mb-2">Create Account</h1>
             <p className="text-indigo-100 opacity-90">Join us and start applying.</p>
          </div>

          <div className="hidden lg:block mb-10 mt-6">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Create an Account.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">It takes less than a minute.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <User className="text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition" size={20} />
                </div>
                <input 
                  type="text" 
                  required value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600/50 dark:focus:ring-indigo-500/50 focus:border-indigo-600 dark:focus:border-indigo-500 dark:text-white transition-all shadow-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className="text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition" size={20} />
                </div>
                <input 
                  type="email" 
                  required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600/50 dark:focus:ring-indigo-500/50 focus:border-indigo-600 dark:focus:border-indigo-500 dark:text-white transition-all shadow-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className="text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition" size={20} />
                </div>
                <input 
                  type="password" 
                  required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600/50 dark:focus:ring-indigo-500/50 focus:border-indigo-600 dark:focus:border-indigo-500 dark:text-white transition-all shadow-sm"
                  placeholder="••••••••"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Must be at least 8 characters long.</p>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(79,70,229,0.3)] transform hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-indigo-500/40"
            >
              Create Account
            </button>            
          </form>

          <div className="mt-8 text-center text-gray-600 dark:text-slate-400">
            Already have an account? <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline transition">Log in</Link>
          </div>
          
          <div className="mt-12 pt-6 border-t border-gray-100 dark:border-slate-800 text-center text-sm text-gray-500">
             By signing up, you agree to our <a href="#" className="underline hover:text-gray-800 dark:hover:text-gray-300">Terms of Service</a> and <a href="#" className="underline hover:text-gray-800 dark:hover:text-gray-300">Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;