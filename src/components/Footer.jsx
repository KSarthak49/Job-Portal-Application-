import React from 'react';
import { Briefcase, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-bold text-white text-2xl">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Briefcase size={24} />
            </div>
            <span>JobNova</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Connecting the world's best talent with the world's best companies. Start your journey today.
          </p>
          <div className="flex gap-4 pt-4">
            <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-white transition"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="text-white font-bold mb-6">For Candidates</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/jobs" className="hover:text-white transition">Browse Jobs</Link></li>
            <li><Link to="/categories" className="hover:text-white transition">Browse Categories</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition">Candidate Dashboard</Link></li>
            <li><Link to="/saved" className="hover:text-white transition">Saved Jobs</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="text-white font-bold mb-6">For Employers</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/recruiter/post-job" className="hover:text-white transition">Post a Job</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition">Pricing Plans</Link></li>
            <li><Link to="/admin/login" className="hover:text-red-400 transition text-slate-500">Admin Portal</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-6">Stay Updated</h4>
          <p className="text-sm text-slate-400 mb-4">Subscribe to our newsletter for the latest job market trends.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-slate-800 text-white px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} JobNova Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;