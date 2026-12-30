
const express = require('express');
const router = express.Router();

const Student = require('../models/Student');
const authMiddleware = require('../middleware/authMiddleware');

// ==================================
// GET LOGGED-IN STUDENT PROFILE
// ==================================

router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const student = await Student.findById(req.user.id)
            .select('-password');

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        console.error("Profile Error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
});
router.get('/test', (req, res) => {
    res.json({
        success: true,
        message: "Student routes are working!"
    });
});

module.exports = router;
