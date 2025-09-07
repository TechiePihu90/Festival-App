const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const Notification = require('../models/Notification');
const Status = require('../models/Status'); // Only one content model

// ✅ Helper to get owner of the content
const getContentOwnerId = async (contentId) => {
  const content = await Status.findById(contentId);
  if (!content) throw new Error('Content not found');
  return content.uploadedBy;
};

// ➕ Add Comment
exports.addComment = async (req, res) => {
  try {
    const { contentType, contentId, text } = req.body;

    // Check if user is authenticated
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Validate input
    if (!contentType || !contentId || !text) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!mongoose.Types.ObjectId.isValid(contentId)) {
      return res.status(400).json({ error: 'Invalid content ID' });
    }

    // Create comment
    const comment = await Comment.create({
      user: req.user._id,
      contentType,
      contentId,
      text,
    });

    // Notify content owner (if not self)
    const contentOwnerId = await getContentOwnerId(contentId);

    if (String(contentOwnerId) !== String(req.user._id)) {
      await Notification.create({
        user: contentOwnerId.toString(),
        message: `${req.user.name || 'Someone'} commented on your ${contentType.toLowerCase()}`,
      });
    }

    res.status(201).json(comment);
  } catch (err) {
    console.error("❌ Error in addComment:", err);
    res.status(500).json({ error: err.message || 'Failed to add comment' });
  }
};

// 👍 Like or Unlike
exports.toggleLike = async (req, res) => {
  try {
    const { contentType, contentId } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!contentType || !contentId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!mongoose.Types.ObjectId.isValid(contentId)) {
      return res.status(400).json({ error: 'Invalid content ID' });
    }

    const existingLike = await Like.findOne({
      user: req.user._id,
      contentType,
      contentId,
    });

    if (existingLike) {
      await existingLike.remove();
      return res.status(200).json({ message: 'Unliked successfully' });
    } else {
      await Like.create({
        user: req.user._id,
        contentType,
        contentId,
      });

      const contentOwnerId = await getContentOwnerId(contentId);

      if (String(contentOwnerId) !== String(req.user._id)) {
        await Notification.create({
          user: contentOwnerId.toString(),
          message: `${req.user.name || 'Someone'} liked your ${contentType.toLowerCase()}`,
        });
      }

      return res.status(201).json({ message: 'Liked successfully' });
    }
  } catch (err) {
    console.error("❌ Error in toggleLike:", err);
    res.status(500).json({ error: err.message || 'Failed to like/unlike' });
  }
};

// 💬 Get Comments
exports.getComments = async (req, res) => {
  try {
    const { contentType, contentId } = req.query;

    if (!contentType || !contentId) {
      return res.status(400).json({ error: 'Missing contentType or contentId' });
    }

    const comments = await Comment.find({ contentType, contentId })
      .populate('user', 'name profilePicture')
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("❌ Error in getComments:", err);
    res.status(500).json({ error: err.message || 'Failed to fetch comments' });
  }
};

// ❤️ Get Likes
exports.getLikes = async (req, res) => {
  try {
    const { contentType, contentId } = req.query;

    if (!contentType || !contentId) {
      return res.status(400).json({ error: 'Missing contentType or contentId' });
    }

    const likes = await Like.find({ contentType, contentId })
      .populate('user', 'name profilePicture');

    res.status(200).json(likes);
  } catch (err) {
    console.error("❌ Error in getLikes:", err);
    res.status(500).json({ error: err.message || 'Failed to fetch likes' });
  }
};

