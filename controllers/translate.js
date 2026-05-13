const axios = require('axios');

// @desc    Translate text
// @route   POST /api/v1/translate
// @access  Public
exports.translateText = async (req, res, next) => {
    try {
        const { text, targetLanguage } = req.body;

        if (!text || !targetLanguage) {
            return res.status(400).json({ success: false, error: 'Please provide text and target language' });
        }

        const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;

        if (!apiKey || apiKey === 'YOUR_GOOGLE_TRANSLATE_API_KEY') {
            // Mock translation if no API key
            return res.status(200).json({ 
                success: true, 
                translatedText: `[Mock Translated to ${targetLanguage}]: ${text}` 
            });
        }

        const response = await axios.post(`https://translation.googleapis.com/language/translate/v2?key=${apiKey}`, {
            q: text,
            target: targetLanguage
        });

        res.status(200).json({
            success: true,
            translatedText: response.data.data.translations[0].translatedText
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
