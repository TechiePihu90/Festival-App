// app.js
const express = require('express');
const app = express();
const statusRoutes = require('./routes/statusRoute');
const notificationRoutes = require('./routes/notificationRoute');
const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');
const interactRoutes = require('./routes/interactRoutes');
const cors = require('cors');

// Middleware
app.use(cors());
app.use(express.json()); // to parse JSON request bodies

// Routes
app.use('/api/status', statusRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/auth', authRoutes)
app.use('/api/reports', reportRoutes);
app.use('/api/interact', interactRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Indian Fest Status Song Backend Running!');
});

module.exports = app;
