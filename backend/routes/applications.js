const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// @route   POST api/applications/:jobId
// @desc    Apply for a job with a resume upload
// @access  Private (Seeker)
router.post('/:jobId', [auth, upload.single('resume')], async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ msg: 'Job not found' });
        }

        const user = await User.findById(req.user.id);
        if (user.role !== 'seeker') {
            return res.status(403).json({ msg: 'Only seekers can apply' });
        }

        // Check if already applied
        const existingApp = await Application.findOne({ jobId: req.params.jobId, userId: req.user.id });
        if (existingApp) {
            return res.status(400).json({ msg: 'You have already applied for this job' });
        }

        // Determine resume URL (uploaded file or provided URL)
        let resumeUrl = req.body.resumeUrl || user.resumeUrl;
        if (req.file) {
            // If file was uploaded via multer, construct URL
            resumeUrl = `/uploads/resumes/${req.file.filename}`;
            // optionally save the URL to user profile
            user.resumeUrl = resumeUrl;
            await user.save();
        }

        if (!resumeUrl) {
           return res.status(400).json({ msg: 'Resume is required to apply' });
        }

        const newApplication = new Application({
            jobId: req.params.jobId,
            userId: req.user.id,
            applicantName: req.body.applicantName || user.name,
            resumeUrl: resumeUrl,
            coverLetter: req.body.coverLetter || user.coverLetter
        });

        const app = await newApplication.save();

        // Increment applicant count on job
        job.applicants += 1;
        await job.save();

        res.json(app);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/applications/employer
// @desc    Get all applications for employer's jobs
// @access  Private (Employer)
router.get('/employer', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (user.role !== 'employer') {
            return res.status(403).json({ msg: 'Not authorized' });
        }

        // Find all jobs by this employer
        const jobs = await Job.find({ employerId: req.user.id });
        const jobIds = jobs.map(job => job._id);

        // Find all applications for these jobs
        const applications = await Application.find({ jobId: { $in: jobIds } }).sort({ appliedAt: -1 }).populate('jobId', ['title', 'company']);
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/applications/user
// @desc    Get all active applications for the logged-in user
// @access  Private (Seeker)
router.get('/user', auth, async (req, res) => {
    try {
        const applications = await Application.find({ userId: req.user.id }).sort({ appliedAt: -1 }).populate('jobId', ['title', 'company']);
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/applications/upload-resume
// @desc    Upload resume from profile page
// @access  Private (Seeker)
router.post('/upload-resume', [auth, upload.single('resume')], async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'No file uploaded' });
        }

        const resumeUrl = `/uploads/resumes/${req.file.filename}`;
        
        let user = await User.findById(req.user.id);
        if(user) {
            user.resumeUrl = resumeUrl;
            await user.save();
        }

        res.json({ resumeUrl, msg: 'Resume uploaded successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
