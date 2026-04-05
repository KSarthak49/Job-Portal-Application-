import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building, Building2, LayoutGrid, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RecruiterSignup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ 
      name: name, 
      email: email, 
      company: company, 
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
             <h1 className="text-3xl font-bold mb-2">Create Company Account</h1>
             <p className="text-slate-300 opacity-90">Start hiring top talent.</p>
          </div>

          <div className="hidden lg:flex items-center gap-3 mb-8 mt-6">
             <div className="w-12 h-12 bg-slate-900 dark:bg-teal-500/10 flex items-center justify-center rounded-xl shadow-sm border border-slate-800 dark:border-teal-500/20">
                <Building2 size={24} className="text-white dark:text-teal-400" />
             </div>
             <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">Employer Portal</div>
          </div>

          <div className="hidden lg:block mb-10">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Create Account.</h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg">Build your team with the best talent.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <User className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm" placeholder="Jane Doe" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Company Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Building className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input type="text" required value={company} onChange={(e) => setCompany(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm" placeholder="Acme Corp" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Work Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Mail className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm" placeholder="hr@company.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                   <Lock className="text-gray-400 group-focus-within:text-teal-600 dark:group-focus-within:text-teal-400 transition" size={20} />
                </div>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-teal-600/50 dark:focus:ring-teal-500/50 focus:border-teal-600 dark:focus:border-teal-500 dark:text-white transition-all shadow-sm" placeholder="••••••••" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 mt-4 bg-slate-900 hover:bg-slate-800 dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-900 text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(15,23,42,0.2)] dark:shadow-[0_8px_30px_rgba(20,184,166,0.2)] transform hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-slate-500/40 dark:focus:ring-teal-500/40">
              Register Company
            </button>
          </form>

          <div className="mt-8 text-center text-gray-600 dark:text-slate-400">
            Already have an account? <Link to="/recruiter/login" className="text-slate-900 dark:text-white font-bold hover:underline transition">Log in</Link>
          </div>
        </div>
      </div>

       {/* Right Column: Visual Area */}
       <div className="hidden lg:flex w-1/2 relative bg-[#0B1120] border-l border-slate-800 overflow-hidden items-center justify-center">
         {/* Grid Pattern Background */}
         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] mix-blend-overlay"></div>
         
         {/* Animated ambient background */}
        <div className="absolute top-[30%] right-[10%] w-[35rem] h-[35rem] bg-teal-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[25rem] h-[25rem] bg-indigo-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 px-16 max-w-xl text-white">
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
      </div>
      
    </div>
  );
};

export default RecruiterSignup;