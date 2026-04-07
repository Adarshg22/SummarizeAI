const Summary = require('../models/Summary');
const { extractTextFromFile, extractTextFromUrl } = require('../utils/textExtractor');
const { summarizeText } = require('../utils/geminiAPI');

// @desc    Generate summary from text, file, or URL
// @route   POST /api/summary/generate
// @access  Private
const generateSummary = async (req, res) => {
  try {
    const { text, url, type, sourceType, tone, format, language } = req.body;
    let extractedText = '';

    if (!type || !['Short', 'Medium', 'Detailed'].includes(type)) {
      return res.status(400).json({ message: 'Invalid summary type. Choose Short, Medium, or Detailed.' });
    }

    if (!sourceType) {
      return res.status(400).json({ message: 'Source type is required (text, url, or file).' });
    }

    // 1. Extract text based on sourceType
    if (sourceType === 'file') {
      if (!req.file) {
        return res.status(400).json({ message: 'Please upload a file.' });
      }
      extractedText = await extractTextFromFile(req.file.path, req.file.mimetype);
    } else if (sourceType === 'url') {
      if (!url) {
        return res.status(400).json({ message: 'Please provide a valid URL.' });
      }
      extractedText = await extractTextFromUrl(url);
    } else if (sourceType === 'text') {
      if (!text || text.trim().length < 50) {
        return res.status(400).json({ message: 'Please provide at least 50 characters of text.' });
      }
      extractedText = text;
    } else {
      return res.status(400).json({ message: 'Invalid sourceType.' });
    }

    const safeExtractedText = (extractedText || "").toString();

    if (!safeExtractedText || safeExtractedText.trim().length < 50) {
      return res.status(400).json({ message: 'Extracted content is too short to summarize (minimum 50 characters).' });
    }

    // 2. Generate summary using Gemini API with new options
    const aiResponse = await summarizeText(safeExtractedText, { type, tone, format, language });

    // 3. Save to database
    const newSummary = await Summary.create({
      userId: req.user._id,
      originalText: safeExtractedText.substring(0, 10000), 
      summary: aiResponse.summary,
      keywords: aiResponse.keywords,
      type,
      tone: tone || 'Professional',
      format: format || 'Executive Summary',
      language: language || 'English',
      sourceType,
    });

    res.status(201).json(newSummary);
  } catch (error) {
    console.error('Summarization generation error:', error);
    res.status(500).json({ 
      message: error.message || 'An unexpected error occurred during summarization.'
    });
  }
};

// @desc    Get user summaries
// @route   GET /api/summary
// @access  Private
const getUserSummaries = async (req, res) => {
  try {
    const summaries = await Summary.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(summaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a summary
// @route   DELETE /api/summary/:id
// @access  Private
const deleteSummary = async (req, res) => {
  try {
    const summary = await Summary.findById(req.params.id);

    if (summary) {
      if (summary.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      await summary.deleteOne();
      res.json({ message: 'Summary removed' });
    } else {
      res.status(404).json({ message: 'Summary not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateSummary, getUserSummaries, deleteSummary };
