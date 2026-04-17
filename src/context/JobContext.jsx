/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const { token, user } = useAuth();
  
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs", err);
    }
  };

  // Fetch applications based on user role
  const fetchApplications = async () => {
    if (!token || !user) return;
    try {
      const endpoint = user.role === 'employer' ? '/api/applications/employer' : '/api/applications/user';
      const res = await fetch(endpoint, {
        headers: {
          'x-auth-token': token
        }
      });
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error fetching applications", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if(token && user) {
        fetchApplications();
    } else {
        setApplications([]);
    }
  }, [token, user]);

  const addJob = async (jobData) => {
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(jobData)
      });
      const newJob = await res.json();
      setJobs([newJob, ...jobs]);
      return newJob;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const applyForJob = async (jobId, formData) => {
    try {
      // formData is a FormData object containing 'resume' file and other fields
      const res = await fetch(`/api/applications/${jobId}`, {
        method: 'POST',
        headers: {
            'x-auth-token': token
        },
        body: formData // Must NOT set Content-Type header manually for FormData to work
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Application failed');

      await fetchApplications(); // Refresh applications list
      await fetchJobs(); // Refresh job listing to get updated applicant count
      
      return data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const deleteJob = async (jobId) => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: 'DELETE',
        headers: {
          'x-auth-token': token
        }
      });
      if(!res.ok) throw new Error('Deletion failed');
      
      setJobs(prev => prev.filter(job => job.id !== jobId && job._id !== jobId));
      setApplications(prev => prev.filter(app => app.jobId !== jobId && app.jobId?._id !== jobId));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <JobContext.Provider value={{ jobs, applications, addJob, applyForJob, deleteJob, fetchJobs, fetchApplications }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);