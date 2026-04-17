import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Rocket, ChevronLeft, LayoutGrid, Building, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [role, setRole] = useState('jobseeker'); // 'jobseeker' or 'employer'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const roleString = role === 'jobseeker' ? 'seeker' : 'employer';
    try {
      if (role === 'jobseeker') {
        await register({ name, email, password, role: roleString });
        navigate('/jobs');
      } else {
        await register({ name, email, password, companyName: company, role: roleString });
        navigate('/recruiter/dashboard');
      }
    } catch (err) {
      alert("Registration Failed: " + err.message);
    }
  };

  const isEmployer = role === 'employer';

  return (
    <div className={`min-h-screen flex text-gray-900 dark:text-white transition-colors duration-500 bg-white ${isEmployer ? 'dark:bg-[#0B1120]' : 'dark:bg-slate-950'}`}>
      
      {/* Left Column: Visual Area */}
      <div className={`hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center transition-colors duration-500 ${isEmployer ? 'bg-[#0B1120] border-r border-slate-800' : 'bg-slate-900'}`}>
         
         {/* Employer Grid Pattern */}
         {isEmployer && (
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] mix-blend-overlay"></div>
         )}
         
         {/* Animated ambient background */}
        <div className={`absolute rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob transition-all duration-1000 ${
            isEmployer 
            ? 'top-[30%] right-[10%] w-[35rem] h-[35rem] bg-teal-600 blur-[150px] opacity-20' 
            : 'top-[10%] left-[10%] w-[40rem] h-[40rem] bg-indigo-600'
        }`}></div>
        <div className={`absolute rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob animation-delay-2000 transition-all duration-1000 ${
            isEmployer
            ? 'bottom-[10%] left-[10%] w-[25rem] h-[25rem] bg-emerald-600 blur-[150px] opacity-20'
            : 'bottom-[10%] right-[10%] w-[40rem] h-[40rem] bg-purple-600'
        }`}></div>
        
        <div className="relative z-10 px-16 max-w-2xl text-white">
           {isEmployer ? (
               // --- EMPLOYER VISUALS ---
               <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h1 className="text-4xl font-bold mb-6 leading-tight">
                        Transform your <br/>
                        <span className="text-teal-400">recruitment process.</span>
                    </h1>
                    <p className="text-xl text-slate-400 mb-12">
                        Join thousands of companies using our platform to scale their teams effortlessly.
                    </p>
                    <div className="space-y-6">
                        {[
                            { icon: <LayoutGrid className="text-teal-400" />, title: "Beautiful Job Posts", desc: "Showcase your company culture and attract the right candidates." },
                            { icon: <User className="text-teal-400" />, title: "Applicant Tracking", desc: "Manage applications seamlessly from one intuitive dashboard." },
                        ].map((feature, i) => (
                            <div key={i} className="flex gap-4 items-start bg-slate-900/50 backdrop-blur-md border border-slate-800 p-5 rounded-2xl">
                                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 shadow-inner">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
               </div>
           ) : (
               // --- JOB SEEKER VISUALS ---
               <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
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

          <div className="hidden lg:block mb-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Create Account.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">
                {isEmployer ? 'Build your team with the best talent.' : 'It takes less than a minute.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Dynamic Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <User className={`transition ${isEmployer ? 'text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400' : 'text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400'}`} size={20} />
                </div>
                <input 
                  type="text" 
                  required value={name} onChange={(e) => setName(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 dark:text-white transition-all shadow-sm ${
                      isEmployer ? 'focus:ring-teal-600/50 focus:border-teal-600' : 'focus:ring-indigo-600/50 focus:border-indigo-600'
                  }`}
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Employer Only: Company Name */}
            {isEmployer && (
                <div className="animate-in fade-in zoom-in-95 duration-300">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Company Name</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Building className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                        </div>
                        <input 
                            type="text" 
                            required value={company} onChange={(e) => setCompany(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 focus:border-teal-600 dark:text-white transition-all shadow-sm"
                            placeholder="Acme Corp"
                        />
                    </div>
                </div>
            )}

            {/* Email Field - dynamically labels HR Email if employer */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  {isEmployer ? 'HR / Work Email' : 'Email Address'}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className={`transition ${isEmployer ? 'text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400' : 'text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400'}`} size={20} />
                </div>
                <input 
                  type="email" 
                  required value={email} onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 dark:text-white transition-all shadow-sm ${
                      isEmployer ? 'focus:ring-teal-600/50 focus:border-teal-600' : 'focus:ring-indigo-600/50 focus:border-indigo-600'
                  }`}
                  placeholder={isEmployer ? "hr@company.com" : "you@example.com"}
                />
              </div>
              {isEmployer && (
                  <p className="text-xs text-teal-600 dark:text-teal-400 mt-1.5 font-medium">
                      * Using a work domain expedites account verification.
                  </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className={`transition ${isEmployer ? 'text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400' : 'text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400'}`} size={20} />
                </div>
                <input 
                  type="password" 
                  required value={password} onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 dark:text-white transition-all shadow-sm ${
                      isEmployer ? 'focus:ring-teal-600/50 focus:border-teal-600' : 'focus:ring-indigo-600/50 focus:border-indigo-600'
                  }`}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`w-full py-4 mt-6 text-white font-bold rounded-xl transform hover:-translate-y-0.5 transition-all outline-none ${
                  isEmployer 
                  ? 'bg-slate-900 hover:bg-slate-800 dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-900 shadow-[0_8px_30px_rgba(20,184,166,0.2)] focus:ring-4 focus:ring-teal-500/40' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-[0_8px_30px_rgba(79,70,229,0.3)] focus:ring-4 focus:ring-indigo-500/40'
              }`}
            >
              {isEmployer ? 'Register Company' : 'Create Account'}
            </button>            
          </form>

          <div className="mt-8 text-center text-gray-600 dark:text-slate-400">
            Already have an account? <Link to="/login" className={`font-bold hover:underline transition ${isEmployer ? 'text-slate-900 dark:text-teal-400' : 'text-indigo-600 dark:text-indigo-400'}`}>Log in</Link>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Signup;