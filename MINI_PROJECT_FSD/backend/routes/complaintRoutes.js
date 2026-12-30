
const express = require('express');
const router = express.Router();

const Complaint = require('../models/Complaint');
const authMiddleware = require('../middleware/authMiddleware');

// Submit a new complaint
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { title, category, description, location } = req.body || {};

        // Validate required fields
        if (!title || !category || !description || !location) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields.'
            });
        }

        // Create complaint
        const complaint = new Complaint({
            student: req.user.id,
            title,
            category,
            description,
            location
        });

        await complaint.save();

        res.status(201).json({
            success: true,
            message: 'Complaint submitted successfully!',
            complaint
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error submitting complaint.',
            error: error.message
        });
    }
});

// Get complaints submitted by logged-in student
router.get('/my', authMiddleware, async (req, res) => {
    try {
        const complaints = await Complaint.find({
            student: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching complaints.',
            error: error.message
        });
    }
});


module.exports = router;
