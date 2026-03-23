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

// @desc    Update user password
// @route   PUT /api/users/:id/password
// @access  Private (Admin)
const updatePassword = async (req, res) => {
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({ message: 'Please provide a new password' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    user.password = password; // Pre-save hook will handle hashing
    await user.save();

    res.json({ message: 'Password updated successfully' });
};

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Private (Admin)
const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'Admin' && user.id === req.user.id) {
        return res.status(400).json({ message: 'Cannot delete your own admin account' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed successfully' });
};

module.exports = {
    getAllUsers,
    getMaintenanceStaff,
    createUser,
    updatePassword,
    deleteUser
};
