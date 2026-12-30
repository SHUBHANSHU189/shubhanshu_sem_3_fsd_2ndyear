
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');
const Complaint = require('../models/Complaint');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// ==================================
// ADMIN LOGIN
// ==================================

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required!'
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password!'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password!'
            });
        }

        const token = jwt.sign(
            {
                id: admin._id,
                role: 'admin'
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            success: true,
            message: 'Admin login successful!',
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        console.error('Admin Login Error:', error);

        res.status(500).json({
            success: false,
            message: 'Server error during admin login!'
        });
    }
});

// ==================================
// GET ALL COMPLAINTS (ADMIN ONLY)
// ==================================

router.get('/complaints', adminMiddleware, async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate('student', 'name email rollNumber')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {
        console.error('Fetch Complaints Error:', error);

        res.status(500).json({
            success: false,
            message: 'Error fetching all complaints.'
        });
    }
});

// ==================================
// UPDATE COMPLAINT STATUS (ADMIN ONLY)
// ==================================

router.patch('/complaints/:id/status', adminMiddleware, async (req, res) => {
    try {
        const { status } = req.body || {};

        const allowedStatuses = [
            'Pending',
            'In Progress',
            'Resolved'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid complaint status.'
            });
        }

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found.'
            });
        }

        complaint.status = status;
        await complaint.save();

        res.status(200).json({
            success: true,
            message: 'Complaint status updated successfully!',
            complaint
        });

    } catch (error) {
        console.error('Update Status Error:', error);

        res.status(500).json({
            success: false,
            message: 'Error updating complaint status.'
        });
    }
});

module.exports = router;
