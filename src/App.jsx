import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 1. Component Imports
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Companies from "./components/Companies";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// 2. Page Imports (Now including Login and Signup!)
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login"; // Added real Login page
import Signup from "./pages/Signup"; // Added real Signup page
import RecruiterLogin from "./pages/RecruiterLogin";
import RecruiterSignup from "./pages/RecruiterSignup";
import EmployerDashboard from "./pages/EmployerDashboard";
import PostJob from "./pages/PostJob";
import UserProfile from "./pages/UserProfile";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

// --- Page Composites & Placeholders ---

// The Home page combines multiple sections
const Home = () => (
  <>
    <Hero />
    <Companies />
    <Contact />
  </>
);

// Placeholder for Services (since we haven't built a real one yet)
const Services = () => (
  <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300">
    <h1 className="text-3xl font-bold">Our Services (Coming Soon)</h1>
  </div>
);

// --- Main App Component ---

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300 font-sans">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<Home />} />

            {/* Job Board Routes */}
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />

            {/* Utility & Auth Routes */}
            <Route path="/services" element={<Services />} />

            {/* These now point to your real files! */}
            <Route path="/Login" element={<Login />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/recruiter/login" element={<RecruiterLogin />} />
            <Route path="/recruiter/signup" element={<RecruiterSignup />} />
            <Route
              path="/recruiter/dashboard"
              element={<EmployerDashboard />}
            />
            <Route path="/recruiter/post-job" element={<PostJob />} />

            {/* New Routes */}
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/login" element={<AdminLogin />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
