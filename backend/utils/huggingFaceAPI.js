const axios = require('axios');

const summarizeText = async (text, type) => {
  try {
    const HF_API_KEY = process.env.HF_API_KEY;
    if (!HF_API_KEY) {
      throw new Error('Hugging Face API key is missing');
    }

    const API_URL = 'https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn';

    let min_length, max_length;
    if (type === 'Short') {
      min_length = 30;
      max_length = 100;
    } else if (type === 'Medium') {
      min_length = 100;
      max_length = 250;
    } else {
      min_length = 200;
      max_length = 500;
    }

    const truncatedText = text.substring(0, 4000);

    const response = await axios.post(
      API_URL,
      {
        inputs: truncatedText,
        parameters: {
          min_length,
          max_length,
          truncation: 'only_first',
        },
      },
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data && response.data[0] && response.data[0].summary_text) {
      return response.data[0].summary_text;
    } else {
      throw new Error('Invalid response from AI Model');
    }
  } catch (error) {
    console.error('Summarization Error:', error.response?.data || error.message);
    throw new Error('Failed to generate summary');
  }
};

module.exports = { summarizeText };
