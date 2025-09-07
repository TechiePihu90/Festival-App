const express = require('express');
const router = express.Router();
const {
  createNotification,
  getNotifications
} = require('../controllers/notificationController');

// POST: Add new notification
router.post('/', createNotification);

// GET: Fetch all notifications
router.get('/', getNotifications);

module.exports = router;
