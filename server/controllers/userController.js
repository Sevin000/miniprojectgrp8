const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Admin, Warden)
const getAllUsers = async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
};

// @desc    Get maintenance staff
// @route   GET /api/users/maintenance
// @access  Private (Warden, Admin)
const getMaintenanceStaff = async (req, res) => {
    const staff = await User.find({ role: 'Maintenance' }).select('-password');
    res.json(staff);
};

// @desc    Create a user
// @route   POST /api/users
// @access  Private (Admin)
const createUser = async (req, res) => {
    const { name, email, password, role, studentDetails, maintenanceDetails } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
        role,
        studentDetails,
        maintenanceDetails
    });

    if (user) {
        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

module.exports = {
    getAllUsers,
    getMaintenanceStaff,
    createUser
};
