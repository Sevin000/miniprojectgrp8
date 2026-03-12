const express = require('express');
const router = express.Router();
const {
    createComplaint,
    getMyComplaints
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('Student'), createComplaint);
router.get('/my', protect, authorize('Student'), getMyComplaints);

module.exports = router;
