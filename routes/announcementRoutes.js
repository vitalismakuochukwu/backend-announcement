const express = require('express');
const router = express.Router();
const { getAnnouncements, createAnnouncement } = require('../controller/announcementController');

router.route('/')
  .get(getAnnouncements)
  .post(createAnnouncement);

module.exports = router;