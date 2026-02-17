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

module.exports = {
    getAllUsers,
    getMaintenanceStaff
};
