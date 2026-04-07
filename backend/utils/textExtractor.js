const fs = require('fs');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const axios = require('axios');
const cheerio = require('cheerio');

const extractTextFromFile = async (filePath, mimeType) => {
  let text = '';
  try {
    if (mimeType === 'application/pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      text = data.text;
    } else if (
      mimeType === 'application/msword' ||
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const result = await mammoth.extractRawText({ path: filePath });
      text = result.value;
    } else if (mimeType === 'text/plain') {
      text = fs.readFileSync(filePath, 'utf8');
    } else {
      throw new Error('Unsupported file type');
    }
  } catch (err) {
    throw new Error('Failed to extract text from file: ' + err.message);
  } finally {
    // Clean up the uploaded file after extraction with defensive error handling
    try {
      if (fs.existsSync(filePath)) {
        // Slight delay can help on Windows to release file handles
        setTimeout(() => {
          try {
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
          } catch (e) {
            console.warn('Post-extraction cleanup skipped (file busy):', filePath);
          }
        }, 100);
      }
    } catch (err) {
      console.warn('Cleanup check failed:', err.message);
    }
  }
  return text;
};

const extractTextFromUrl = async (url) => {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);
    
    // Remove scripts and styles
    $('script, style').remove();
    
    let text = $('body').text().replace(/\s+/g, ' ').trim();
    if (!text || text.length < 50) {
      throw new Error('Could not extract enough text from URL');
    }
    return text;
  } catch (err) {
    throw new Error('Failed to extract text from URL: ' + err.message);
  }
};

module.exports = { extractTextFromFile, extractTextFromUrl };
