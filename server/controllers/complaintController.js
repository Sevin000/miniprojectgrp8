const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');
const User = require('../models/User');

let mockComplaints = [];
let mockComplaintId = 1;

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

    if (mongoose.connection.readyState !== 1) {
        const newComplaint = {
            id: String(mockComplaintId),
            _id: String(mockComplaintId),
            student: req.user.id,
            studentName: req.user.name,
            title, description, category, priority, room, block,
            timeline: [{ status: 'Pending', note: 'Complaint submitted', updatedBy: req.user.name }],
            status: 'Pending',
            createdAt: new Date().toISOString()
        };
        mockComplaintId++;
        mockComplaints.push(newComplaint);
        return res.status(201).json(newComplaint);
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
    if (mongoose.connection.readyState !== 1) {
        const myComplaints = mockComplaints.filter(c => String(c.student) === String(req.user.id));
        return res.status(200).json(myComplaints.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
    const complaints = await Complaint.find({ student: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(complaints);
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private (Warden, Admin)
const getAllComplaints = async (req, res) => {
    const complaints = await Complaint.find()
        .populate('student', 'name email room block')
        .populate('assignedStaff', 'name')
        .populate('assignedWarden', 'name')
        .sort({ createdAt: -1 });
    res.status(200).json(complaints);
};

// @desc    Get assigned complaints
// @route   GET /api/complaints/assigned
// @access  Private (Maintenance)
const getAssignedComplaints = async (req, res) => {
    const complaints = await Complaint.find({ assignedStaff: req.user.id }).sort({ updatedAt: -1 });
    res.status(200).json(complaints);
};

// @desc    Assign staff to complaint
// @route   PUT /api/complaints/assign/:id
// @access  Private (Warden)
const assignStaff = async (req, res) => {
    const { staffId } = req.body;

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    const staff = await User.findById(staffId);
    if (!staff || staff.role !== 'Maintenance') {
        return res.status(400).json({ message: 'Invalid staff member' });
    }

    complaint.assignedStaff = staffId;
    complaint.assignedWarden = req.user.id;
    complaint.status = 'Assigned';
    complaint.timeline.push({
        status: 'Assigned',
        note: `Task Assigned to ${staff.name}`,
        updatedBy: req.user.name
    });

    await complaint.save();
    res.status(200).json(complaint);
};

// @desc    Update complaint status
// @route   PUT /api/complaints/update-status/:id
// @access  Private (Maintenance, Warden)
const updateStatus = async (req, res) => {
    const { status, note } = req.body;

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    // Verification: only assigned staff or warden can update
    if (req.user.role === 'Maintenance' && complaint.assignedStaff.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized to update this complaint' });
    }

    complaint.status = status;
    complaint.timeline.push({
        status,
        note: note || `Status updated to ${status}`,
        updatedBy: req.user.name
    });

    await complaint.save();
    res.status(200).json(complaint);
};

// @desc    Resolve complaint
// @route   PUT /api/complaints/resolve/:id
// @access  Private (Warden)
const resolveComplaint = async (req, res) => {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = 'Resolved';
    complaint.timeline.push({
        status: 'Resolved',
        note: 'Complaint marked as resolved',
        updatedBy: req.user.name
    });

    await complaint.save();
    res.status(200).json(complaint);
};

// @desc    Update complaint details (edit)
// @route   PUT /api/complaints/:id
// @access  Private (Warden, Admin)
const updateComplaint = async (req, res) => {
    const { title, description, category, priority, room, block } = req.body;

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    if (title) complaint.title = title;
    if (description) complaint.description = description;
    if (category) complaint.category = category;
    if (priority) complaint.priority = priority;
    if (room) complaint.room = room;
    if (block) complaint.block = block;

    complaint.timeline.push({
        status: complaint.status,
        note: `Complaint details updated by ${req.user.name}`,
        updatedBy: req.user.name
    });

    await complaint.save();
    res.status(200).json(complaint);
};

module.exports = {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    getAssignedComplaints,
    assignStaff,
    updateStatus,
    resolveComplaint,
    updateComplaint
};
