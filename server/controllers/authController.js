const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');

// In-memory fallback
let mockUsers = [];
let mockIdCounter = 1;

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, role, studentDetails, maintenanceDetails } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    if (mongoose.connection.readyState !== 1) {
        if (mockUsers.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const newUser = {
            id: String(mockIdCounter),
            _id: String(mockIdCounter),
            name, email, password, role, studentDetails, maintenanceDetails
        };
        mockIdCounter++;
        mockUsers.push(newUser);
        return res.status(201).json({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            studentDetails: newUser.studentDetails,
            maintenanceDetails: newUser.maintenanceDetails,
            token: generateToken(newUser.id),
        });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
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
            role: user.role,
            studentDetails: user.studentDetails,
            maintenanceDetails: user.maintenanceDetails,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (mongoose.connection.readyState !== 1) {
        const user = mockUsers.find(u => u.email === email && u.password === password);
        if (user) {
            return res.json({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                studentDetails: user.studentDetails,
                maintenanceDetails: user.maintenanceDetails,
                token: generateToken(user.id),
            });
        }
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            studentDetails: user.studentDetails,
            maintenanceDetails: user.maintenanceDetails,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid credentials' });
    }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        const user = mockUsers.find(u => String(u.id) === String(req.user.id));
        if (user) {
            return res.status(200).json(user);
        }
        return res.status(404).json({ message: 'User not found' });
    }

    const user = await User.findById(req.user.id);

    res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        studentDetails: user.studentDetails,
        maintenanceDetails: user.maintenanceDetails,
    });
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
    mockUsers,
};
