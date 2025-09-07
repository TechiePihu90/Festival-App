const express = require('express');
const router = express.Router();
const {
  createReport,
  getAllReports,
  updateReportStatus,
} = require('../controllers/reportController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// POST - User creates a report
router.post('/', protect, createReport);

// GET - Admin fetches all reports
router.get('/', protect, isAdmin, getAllReports);

// PUT - Admin updates a report's status
router.put('/:id', protect, isAdmin, updateReportStatus);

module.exports = router;
