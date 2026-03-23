const express = require('express');
const router = express.Router();
const {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    getAssignedComplaints,
    assignStaff,
    updateStatus,
    resolveComplaint
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('Student'), createComplaint);
router.get('/my', protect, authorize('Student'), getMyComplaints);
router.get('/', protect, authorize('Warden', 'Admin'), getAllComplaints);
router.get('/assigned', protect, authorize('Maintenance'), getAssignedComplaints);

router.put('/assign/:id', protect, authorize('Warden'), assignStaff);
router.put('/update-status/:id', protect, authorize('Maintenance', 'Warden'), updateStatus);
router.put('/resolve/:id', protect, authorize('Warden'), resolveComplaint);
router.put('/mark-notified/:id', protect, authorize('Student'), markNotified);

module.exports = router;
