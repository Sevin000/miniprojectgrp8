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

router.get('/assigned', protect, authorize('Maintenance'), getAssignedComplaints);
router.get('/my', protect, authorize('Student'), getMyComplaints);
router.post('/', protect, authorize('Student'), createComplaint);
router.put('/update-status/:id', protect, authorize('Maintenance', 'Warden'), updateStatus);

module.exports = router;
