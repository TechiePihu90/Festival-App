// routes/statusRoutes.js
const express = require("express");
const router = express.Router();
const statusController = require("../controllers/statusController");
const parser = require("../middleware/uploadMiddlewares"); // <-- use your Cloudinary parser

// POST → create story with Cloudinary upload
router.post("/", parser.single("fileUrl"), statusController.createStory);

// GET → fetch by religion (ongoing/upcoming segregation)
router.get("/:religion", statusController.getStoriesByReligion);

// GET → fetch single story
router.get("/single/:id", statusController.getStoryById);

// DELETE → delete a story
router.delete("/:id", statusController.deleteStory);

module.exports = router;
