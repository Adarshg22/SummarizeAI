const mongoose = require('mongoose');

const summarySchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    originalText: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true, // "Short", "Medium", "Detailed"
    },
    tone: {
      type: String,
      default: 'Professional',
    },
    format: {
      type: String,
      default: 'Executive Summary',
    },
    language: {
      type: String,
      default: 'English',
    },
    keywords: {
      type: [String],
      default: [],
    },
    sourceType: {
      type: String, // "text", "file", "url"
    },
  },
  {
    timestamps: true,
  }
);

const Summary = mongoose.model('Summary', summarySchema);

module.exports = Summary;
