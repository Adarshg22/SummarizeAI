const express = require('express');
const {
  generateSummary,
  getUserSummaries,
  deleteSummary,
} = require('../controllers/summaryController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getUserSummaries);

router.post('/generate', protect, upload.single('file'), generateSummary);

router.route('/:id')
  .delete(protect, deleteSummary);

module.exports = router;
