/* eslint-disable no-unused-vars */
/* eslint-disable no-empty */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { jobs as initialMockJobs } from '../data/jobs';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    try {
      const savedJobs = localStorage.getItem('jobnova_jobs');
      return savedJobs ? JSON.parse(savedJobs) : initialMockJobs;
    } catch (error) {
      console.warn("Storage access denied. Using temporary memory.");
      return initialMockJobs;
    }
  });

  const [applications, setApplications] = useState(() => {
    try {
      const savedApps = localStorage.getItem('jobnova_applications');
      return savedApps ? JSON.parse(savedApps) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('jobnova_jobs', JSON.stringify(jobs));
      localStorage.setItem('jobnova_applications', JSON.stringify(applications));
    } catch (error) { }
  }, [jobs, applications]);

  const addJob = (newJob) => {
    const jobWithMeta = {
      ...newJob,
      id: Date.now(),
      posted: 'Just now',
      applicants: 0, // NEW: Start with 0 applicants
      logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(newJob.company)}&background=random&color=fff`
    };
    setJobs([jobWithMeta, ...jobs]);
  };

  // NEW: Function to track an application
  const applyForJob = (jobId, userDetails) => {
    // 1. Create the application record
    const newApplication = {
      id: Date.now(),
      jobId,
      ...userDetails,
      status: 'Pending',
      appliedAt: new Date().toISOString()
    };

    setApplications(prev => [newApplication, ...prev]);

    // 2. Increase the applicant count on the job
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId
          ? { ...job, applicants: (job.applicants || 0) + 1 }
          : job
      )
    );
  };

  // NEW: Admin capability to delete a job
  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
    setApplications(prev => prev.filter(app => app.jobId !== jobId));
  };


  return (
    // Make sure to expose applyForJob and applications here!
    <JobContext.Provider value={{ jobs, applications, addJob, applyForJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);