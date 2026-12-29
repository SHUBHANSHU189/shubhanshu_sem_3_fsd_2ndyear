
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    }
});

// Student Model
const Student = mongoose.model('Student', studentSchema, 'students');

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => {
        console.log('MongoDB connected');
        console.log('Database:', mongoose.connection.name);
        console.log('Collection:', Student.collection.name);
    })
    .catch((err) => {
        console.log('MongoDB error:', err.message);
    });

// GET: All students
app.get('/students', async (req, res) => {
    try {
        console.log('Database:', mongoose.connection.name);

        const students = await Student.find().lean();

        console.log('Students from database:', students);

        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Add student
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        console.log('Student created:', student);

        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT: Update student
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Delete student
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted', student });
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

// Start server after database connection
mongoose.connection.once('open', () => {
    app.listen(5000, () => {
        console.log('Server running on http://localhost:5000');
    });
});
