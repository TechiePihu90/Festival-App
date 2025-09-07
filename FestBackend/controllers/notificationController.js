const Notification = require('../models/Notification');

// @desc    Add a new notification
// @route   POST /api/notifications
// @access  Admin (can protect later)
exports.createNotification = async (req, res) => {
  try {
    const { message, link, type } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const notification = await Notification.create({
      message,
      link,
      type
    });

    res.status(201).json(notification);
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all notifications
// @route   GET /api/notifications
// @access  Public
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(20);
    res.status(200).json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
