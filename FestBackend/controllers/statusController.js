const Story = require("../models/Status");

// Mapping: religion → allowed contentTypes
const contentMapping = {
  Hinduism: ["Videos", "Songs", "Bhajan", "Katha"],
  Buddhism: ["Videos", "Songs", "AwakenedOnes", "Tale"],
  Islam: ["Videos", "Songs", "Qulam", "Hadith"],
  Sikhism: ["Videos", "Songs", "Gurbani", "Sermon"],
  Christianity: ["Videos", "Songs", "Hymns", "Narrative"],
};

// Create new story
exports.createStory = async (req, res) => {
  try {
    const {
      religion,
      festivalName,
      contentType,
      title,
      description,
      festivalDate,
    } = req.body;

    // religion validation
    if (!contentMapping[religion]) {
      return res.status(400).json({ error: "Invalid religion" });
    }

    // contentType validation
    if (!contentMapping[religion].includes(contentType)) {
      return res
        .status(400)
        .json({ error: `Invalid contentType for ${religion}` });
    }

    // ✅ Cloudinary URL comes from multer-storage-cloudinary
    const fileUrl = req.file ? req.file.path : null;

    const story = new Story({
      religion,
      festivalName,
      contentType,
      title,
      description,
      fileUrl,
      festivalDate,
    });

    await story.save();
    res.status(201).json(story);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get stories by religion with segregation
exports.getStoriesByReligion = async (req, res) => {
  try {
    const { religion } = req.params;
    const today = new Date();

    const ongoing = await Story.find({
      religion,
      festivalDate: { $lte: today },
    });

    const upcoming = await Story.find({
      religion,
      festivalDate: { $gt: today },
    });

    res.json({ ongoing, upcoming });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Get single story by ID
exports.getStoryById = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ error: "Story not found" });
    res.json(story);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Delete story
exports.deleteStory = async (req, res) => {
  try {
    const story = await Story.findByIdAndDelete(req.params.id);
    if (!story) return res.status(404).json({ error: "Story not found" });
    res.json({ message: "Story deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
