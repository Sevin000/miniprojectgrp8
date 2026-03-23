const express = require('express');
const router = express.Router();
const {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    getAssignedComplaints,
    assignStaff,
    updateStatus,
    resolveComplaint,
    updateComplaint
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

<<<<<<< HEAD
router.post('/', protect, authorize('Student', 'Warden'), createComplaint);
router.get('/my', protect, authorize('Student'), getMyComplaints);
router.get('/', protect, authorize('Warden', 'Admin'), getAllComplaints);
router.get('/assigned', protect, authorize('Maintenance'), getAssignedComplaints);

router.put('/assign/:id', protect, authorize('Warden', 'Admin'), assignStaff);
router.put('/update-status/:id', protect, authorize('Maintenance', 'Warden', 'Admin'), updateStatus);
router.put('/resolve/:id', protect, authorize('Warden', 'Admin'), resolveComplaint);
router.put('/:id', protect, authorize('Warden', 'Admin'), updateComplaint);
=======
router.get('/', protect, authorize('Admin'), getAllComplaints);
router.put('/assign/:id', protect, authorize('Admin'), assignStaff);
router.put('/update-status/:id', protect, authorize('Admin'), updateStatus);
router.put('/resolve/:id', protect, authorize('Admin'), resolveComplaint);
router.put('/:id', protect, authorize('Admin'), updateComplaint);
>>>>>>> origin/main

module.exports = router;
