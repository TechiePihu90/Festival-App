const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const interactController = require('../controllers/interactController');

// Comment routes
router.post('/comment', protect, interactController.addComment);
router.get('/comments', interactController.getComments);

// Like routes
router.post('/like', protect, interactController.toggleLike);
router.get('/likes', interactController.getLikes);

module.exports = router;
