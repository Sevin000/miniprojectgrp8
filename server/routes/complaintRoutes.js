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

router.get('/', protect, authorize('Admin'), getAllComplaints);
router.put('/assign/:id', protect, authorize('Admin'), assignStaff);
router.put('/update-status/:id', protect, authorize('Admin'), updateStatus);
router.put('/resolve/:id', protect, authorize('Admin'), resolveComplaint);
router.put('/:id', protect, authorize('Admin'), updateComplaint);

module.exports = router;
