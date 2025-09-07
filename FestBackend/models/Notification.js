const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
  link: {
    type: String, // e.g. to a status or bhajan
  },
  type: {
    type: String,
    enum: ['info', 'festival', 'status', 'bhajan'],
    default: 'info',
  },
  isRead: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
