const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');
const User = require('../models/User');
const Application = require('../models/Application');

// @route   GET api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/jobs
// @desc    Create a job
// @access  Private (Employer only)
router.post('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (user.role !== 'employer') {
            return res.status(403).json({ msg: 'Not authorized to create jobs' });
        }

        const newJob = new Job({
            employerId: req.user.id,
            title: req.body.title,
            company: user.companyName || req.body.company,
            location: req.body.location,
            type: req.body.type,
            salary: req.body.salary,
            category: req.body.category,
            description: req.body.description,
            logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.companyName || req.body.company)}&background=random&color=fff`
        });

        const job = await newJob.save();
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/jobs/:id
// @desc    Delete a job
// @access  Private (Employer or Admin)
router.delete('/:id', auth, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ msg: 'Job not found' });
        }

        // Check user
        const user = await User.findById(req.user.id);
        if (job.employerId.toString() !== req.user.id && user.role !== 'admin') {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await job.deleteOne();
        
        // Also delete applications for this job
        await Application.deleteMany({ jobId: req.params.id });

        res.json({ msg: 'Job removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Job not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
