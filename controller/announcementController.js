const Announcement = require('../models/Announcement');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
const getAnnouncements = async (req, res) => {
  try {
    // Sort by date descending (newest first)
    const announcements = await Announcement.find().sort({ date: -1 });
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an announcement
// @route   POST /api/announcements
// @access  Private
const createAnnouncement = async (req, res) => {
  try {
    const { title, category, content, isImportant } = req.body;

    if (!title || !category || !content) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    const announcement = await Announcement.create({
      title,
      category,
      content,
      isImportant,
    });

    res.status(201).json(announcement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement,
};