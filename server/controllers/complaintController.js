const Complaint = require('../models/Complaint');
const User = require('../models/User');

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private (Student)
const createComplaint = async (req, res) => {
    const { title, description, category, priority, room, block } = req.body;

    if (!title || !description || !category || !room || !block) {
        return res.status(400).json({ message: 'Please add all required fields' });
    }

    if (category.includes('Other') && description.trim().length < 10) {
        return res.status(400).json({ message: 'Please provide a detailed description for category "Other"' });
    }

    const complaint = await Complaint.create({
        student: req.user.id,
        studentName: req.user.name, // Denormalize for easier access
        title,
        description,
        category,
        priority,
        room,
        block,
        timeline: [{
            status: 'Pending',
            note: 'Complaint submitted',
            updatedBy: req.user.name
        }]
    });

    res.status(201).json(complaint);
};

// @desc    Get user's complaints
// @route   GET /api/complaints/my
// @access  Private (Student)
const getMyComplaints = async (req, res) => {
    const complaints = await Complaint.find({ student: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(complaints);
};


module.exports = {
    createComplaint,
    getMyComplaints
};
