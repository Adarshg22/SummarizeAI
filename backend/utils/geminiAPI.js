const axios = require('axios');

/**
 * Summarizes text by automatically discovering which model your API key is allowed to use.
 * This is the ultimate "Proper Way" to solve 404 errors as it adapts to your specific account.
 */
const summarizeText = async (text, options = {}) => {
  try {
    const { 
      type = 'Medium', 
      tone = 'Professional', 
      format = 'Executive Summary', 
      language = 'English' 
    } = options;

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim().replace(/["']/g, "") : null;
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key is missing or empty in your .env file');
    }

    // --- STEP 1: AUTO-DISCOVER MODELS (WITH FALLBACKS) ---
    let modelName = 'gemini-1.5-flash'; // Default safe bet
    try {
      const listUrl = `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`;
      const listResponse = await axios.get(listUrl);
      const availableModels = listResponse.data.models || [];
      const bestModel = availableModels.find(m => 
        m.supportedGenerationMethods.includes("generateContent") && 
        (m.name.includes("flash") || m.name.includes("pro"))
      );
      if (bestModel) {
        modelName = bestModel.name.split('/').pop();
      }
    } catch (discoveryError) {
      console.warn('Model discovery failed, using fallback:', discoveryError.message);
    }

    // Support both v1 and v1beta as needed based on the model
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`;

    // --- STEP 2: BUILD ENHANCED PROMPT ---
    let lengthPrompt = "";
    if (type === 'Short') lengthPrompt = "about 50 words (very concise)";
    else if (type === 'Medium') lengthPrompt = "about 150-200 words";
    else lengthPrompt = "detailed and comprehensive";

    const prompt = `
      Act as a professional document analyst. 
      Summarize the following text with these requirements:
      - Length: ${lengthPrompt}
      - Tone/Style: ${tone}
      - Format: ${format}
      - Target Language: ${language}

      At the END of your response, provide keywords in this exact format:
      KEYWORDS: key1, key2, key3

      Text to summarize:
      ${text}
    `;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { 
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 2048,
      }
    };

    const response = await axios.post(API_URL, payload);

    if (response.data && response.data.candidates && response.data.candidates[0].content) {
      const fullText = response.data.candidates[0].content.parts[0].text.trim();
      
      // Smart extraction of summary and keywords
      const parts = fullText.split(/KEYWORDS:/i);
      const summary = parts[0].trim();
      const keywordsStr = parts[1] ? parts[1].trim() : "Document, Analysis, Summarization";
      const keywords = keywordsStr.split(',').map(k => k.trim().replace(/[#.!*]/g, ''));

      return {
        summary: summary,
        keywords: keywords.slice(0, 5)
      };
    } else {
      throw new Error('Empty response from Gemini API. Check your quota or content safety filters.');
    }
  } catch (error) {
    const errorData = error.response?.data?.error || error.response?.data;
    if (errorData) console.error("GOOGLE API ERROR:", JSON.stringify(errorData, null, 2));
    
    let userFriendlyMessage = error.message;
    if (error.response?.status === 404) userFriendlyMessage = "The selected model was not found. Please verify your API key access.";
    if (error.response?.status === 429) userFriendlyMessage = "API quota exceeded. Please wait a moment.";
    
    throw new Error(`AI Engine Error: ${userFriendlyMessage}`);
  }
};

module.exports = { summarizeText };
