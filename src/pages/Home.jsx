import React from 'react';
import Hero from '../components/Hero';
import JobCategories from '../components/JobCategories';
import FeaturedJobs from '../components/FeaturedJobs';
import Companies from '../components/Companies';
import ProfilePromo from '../components/ProfilePromo';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      {/* 1. Hero with Naukri-style search bar */}
      <Hero />

      {/* 2. Popular Job Categories */}
      <JobCategories />

      {/* 3. Top Companies Hiring */}
      <Companies />

      {/* 4. Featured Job Listings */}
      <FeaturedJobs />

      {/* 5. Profile Promo CTA (hidden when logged in) */}
      <ProfilePromo />

      {/* 6. Contact / Get in Touch */}
      <Contact />
    </>
  );
};

export default Home;
