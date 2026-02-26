import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Briefcase, Sun, Moon, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Handle background blur on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false); // Close mobile menu if open
    navigate('/'); // Redirect to home after logout
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md py-3'
        : 'bg-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white text-2xl group">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/30 group-hover:bg-blue-700 transition">
            <Briefcase size={24} />
          </div>
          <span>JobNova</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition">Home</Link>
          <Link to="/jobs" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition">Jobs</Link>
          <Link to="/services" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition">Services</Link>

          <div className="flex items-center gap-4 ml-4 border-l border-gray-200 dark:border-gray-700 pl-6">

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-800 transition focus:outline-none"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Auth Section (Dynamic) */}
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  to={user.role === 'admin' ? '/admin' : user.role === 'employer' ? '/recruiter/dashboard' : '/profile'}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 px-4 py-1.5 rounded-full border border-gray-200 dark:border-slate-700 transition"
                >
                  <User size={16} className="text-blue-600 dark:text-blue-400" />
                  {user.name || user.email}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold text-red-500 hover:text-red-700 dark:hover:text-red-400 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center bg-gray-100 dark:bg-slate-800 rounded-full p-1 border border-gray-200 dark:border-slate-700">
                <Link
                  to="/login"
                  className="px-4 py-1.5 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-1.5 text-sm font-semibold bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-full shadow-sm hover:shadow transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Controls (Toggle + Menu Button) */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition"
          >
            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <button
            className="text-gray-900 dark:text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
          <Link to="/jobs" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">Jobs</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">Services</Link>

          <div className="h-px bg-gray-100 dark:bg-slate-800 my-2"></div>

          {/* Mobile Auth Section (Dynamic) */}
          {user ? (
            <div className="flex flex-col gap-4">
              <Link
                to={user.role === 'admin' ? '/admin' : user.role === 'employer' ? '/recruiter/dashboard' : '/profile'}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-gray-800 dark:text-gray-200 font-medium px-4 py-3 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg border border-gray-200 dark:border-slate-700 transition"
              >
                <User size={20} className="text-blue-600 dark:text-blue-400" />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Dashboard for</span>
                  <span>{user.name || user.email}</span>
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-center py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg font-bold border border-red-100 dark:border-red-900/30"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-slate-800 transition"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition shadow-lg shadow-blue-500/20"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;