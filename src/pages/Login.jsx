import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Zap, ChevronLeft, Building2, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('jobseeker'); // 'jobseeker' or 'employer'

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const authUser = await login(email, password);
      if (authUser.role === 'seeker' || role === 'jobseeker') {
        navigate(from); 
      } else {
        navigate('/recruiter/dashboard');
      }
    } catch (err) {
      alert("Login Failed: " + err.message);
    }
  };

  const isEmployer = role === 'employer';

  return (
    <div className={`min-h-screen flex text-gray-900 dark:text-white transition-colors duration-500 bg-white ${isEmployer ? 'dark:bg-[#0B1120]' : 'dark:bg-slate-950'}`}>
      
      {/* Left Column: Visual Area (Hidden on mobile) */}
      <div className={`hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center transition-colors duration-500 ${isEmployer ? 'bg-[#0B1120] border-r border-slate-800' : 'bg-slate-900'}`}>
         
         {/* Employer Grid Pattern */}
         {isEmployer && (
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] mix-blend-overlay"></div>
         )}
         
         {/* Animated ambient background - Changes based on role */}
        <div className={`absolute rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob transition-all duration-1000 ${
            isEmployer 
            ? 'top-[20%] left-[20%] w-[30rem] h-[30rem] bg-teal-600 blur-[150px] opacity-20' 
            : 'top-0 right-0 w-[40rem] h-[40rem] bg-blue-500'
        }`}></div>
        <div className={`absolute rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-blob animation-delay-2000 transition-all duration-1000 ${
            isEmployer
            ? 'bottom-[20%] right-[20%] w-[30rem] h-[30rem] bg-emerald-600 blur-[150px] opacity-20'
            : 'bottom-0 left-0 w-[40rem] h-[40rem] bg-indigo-500'
        }`}></div>
        
        <div className="relative z-10 px-16 max-w-2xl text-white">
            {isEmployer ? (
                // --- EMPLOYER VISUALS ---
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 font-medium text-sm">
                        <Building2 size={16} className="text-teal-400" /> Start hiring
                    </div>
                    <h1 className="text-5xl font-bold mb-6 leading-tight">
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
                            "We made our most crucial engineering hire within 48 hours of posting on this platform. Highly recommended."
                        </p>
                    </div>
                </div>
            ) : (
                // --- JOB SEEKER VISUALS ---
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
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
            )}
        </div>
      </div>

      {/* Right Column: Form Area */}
      <div className={`w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative z-20 ${!isEmployer ? 'lg:-ml-6' : ''}`}>
         <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white transition group font-medium">
             <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to home
         </Link>

        <div className="w-full max-w-md mt-10 lg:mt-0">
          
          {/* Role Toggle */}
          <div className="flex p-1 bg-gray-100 dark:bg-slate-800 rounded-xl mb-10 border border-gray-200 dark:border-slate-700">
            <button 
                onClick={() => setRole('jobseeker')}
                className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${role === 'jobseeker' ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
            >
                Job Seeker
            </button>
            <button 
                onClick={() => setRole('employer')}
                className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${role === 'employer' ? 'bg-white dark:bg-slate-600 text-teal-600 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
            >
                Employer / HR
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">
                {isEmployer ? 'Sign in to manage your talent pipeline.' : 'Log in to continue your journey.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                 {isEmployer ? 'Work Email' : 'Email Address'}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className={`transition ${isEmployer ? 'text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400' : 'text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400'}`} size={20} />
                </div>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 dark:text-white transition-all shadow-sm ${
                      isEmployer ? 'focus:ring-teal-600/50 focus:border-teal-600' : 'focus:ring-blue-600/50 focus:border-blue-600'
                  }`}
                  placeholder={isEmployer ? "hr@company.com" : "you@example.com"}
                />
              </div>
            </div>

            <div>
               <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Password</label>
                 <a href="#" className={`text-sm font-medium transition ${isEmployer ? 'text-teal-600 dark:text-teal-400 hover:text-teal-700' : 'text-blue-600 dark:text-blue-400 hover:text-blue-700'}`}>Forgot password?</a>
               </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className={`transition ${isEmployer ? 'text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400' : 'text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400'}`} size={20} />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 dark:text-white transition-all shadow-sm ${
                      isEmployer ? 'focus:ring-teal-600/50 focus:border-teal-600' : 'focus:ring-blue-600/50 focus:border-blue-600'
                  }`}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`w-full py-4 mt-2 text-white font-bold rounded-xl transform hover:-translate-y-0.5 transition-all outline-none ${
                  isEmployer 
                  ? 'bg-slate-900 hover:bg-slate-800 dark:bg-teal-500 dark:text-slate-900 shadow-[0_8px_30px_rgba(20,184,166,0.2)] focus:ring-4 focus:ring-teal-500/40' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-[0_8px_30px_rgba(59,130,246,0.3)] focus:ring-4 focus:ring-blue-500/40'
              }`}
            >
              Sign In {isEmployer ? 'to Dashboard' : ''}
            </button>
          </form>

          <div className="mt-10 text-center text-gray-600 dark:text-slate-400">
            Don't have an account? <Link to="/signup" className={`font-bold hover:underline transition ${isEmployer ? 'text-slate-900 dark:text-teal-400' : 'text-blue-600 dark:text-blue-400'}`}>Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;