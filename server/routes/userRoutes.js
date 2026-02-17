const express = require('express');
const router = express.Router();
const { getAllUsers, getMaintenanceStaff } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('Admin'), getAllUsers);
router.get('/maintenance', protect, authorize('Warden', 'Admin'), getMaintenanceStaff);

module.exports = router;
