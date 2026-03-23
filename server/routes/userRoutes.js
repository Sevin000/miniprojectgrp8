const express = require('express');
const router = express.Router();
const { getAllUsers, getMaintenanceStaff, createUser, updatePassword, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('Admin'), getAllUsers);
router.post('/', protect, authorize('Admin'), createUser);
<<<<<<< HEAD
router.get('/maintenance', protect, authorize('Warden', 'Admin'), getMaintenanceStaff);
=======
router.get('/maintenance', protect, authorize('Admin'), getMaintenanceStaff);
>>>>>>> origin/main
router.put('/:id/password', protect, authorize('Admin'), updatePassword);
router.delete('/:id', protect, authorize('Admin'), deleteUser);

module.exports = router;
