// controllers/reportController.js

const Report = require('../models/Report');

// @desc    Create a new report
// @route   POST /api/reports
// @access  Private
const createReport = async (req, res) => {
  try {
    const { contentType, contentId, reason } = req.body;

    if (!contentType || !contentId || !reason) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newReport = await Report.create({
      reporter: req.user._id, // from authMiddleware
      contentType,
      contentId,
      reason,
    });

    res.status(201).json({ message: 'Report submitted', report: newReport });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error });
  }
};

// @desc    Get all reports
// @route   GET /api/reports
// @access  Admin
const getAllReports = async (req, res) => {
    try {
      const reports = await Report.find()
        .populate('reporter', 'name email') // get user details
        .sort({ createdAt: -1 });
  
      res.status(200).json(reports);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch reports', error });
    }
  };
  
  // @desc    Update report status
  // @route   PUT /api/reports/:id
  // @access  Admin
  const updateReportStatus = async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
  
      const report = await Report.findById(id);
  
      if (!report) {
        return res.status(404).json({ message: 'Report not found' });
      }
  
      report.status = status || report.status;
      await report.save();
  
      res.status(200).json({ message: 'Report updated', report });
    } catch (error) {
      res.status(500).json({ message: 'Error updating report', error });
    }
  };
  module.exports = {
    createReport,
    getAllReports,
    updateReportStatus,
  };
  
