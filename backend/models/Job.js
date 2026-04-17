const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    employerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    type: {
        type: String, // Full-time, Part-time, Contract, etc.
        required: true
    },
    salary: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: "Other"
    },
    description: {
        type: String,
        default: ""
    },
    logo: {
        type: String
    },
    applicants: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', JobSchema);
