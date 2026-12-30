const express = require('express');

const bcrypt = require('bcryptjs');
const Student = require('../models/Student');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/register', (req, res) => {

    const { name, email, password } = req.body;

    res.status(201).json({
        success: true,
        message: "Student registered successfully!",
        student: {
            name,
            email
        }
    });

});

// ==================================
// STUDENT LOGIN
// ==================================

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required!"
            });
        }

        // Find student in MongoDB
        const student = await Student.findOne({
            email: email.trim().toLowerCase()
        });

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: student._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Send token and student details
        res.status(200).json({
            message: "Login successful!",
            token,
            student: {
                id: student._id,
                name: student.name,
                rollNumber: student.rollNumber,
                email: student.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            message: "Server error during login!"
        });
    }
});

module.exports = router;