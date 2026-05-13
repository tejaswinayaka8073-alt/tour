const axios = require('axios');

// @desc    Get weather for a city
// @route   GET /api/v1/weather/:city
// @access  Public
exports.getWeather = async (req, res, next) => {
    try {
        const { city } = req.params;
        const apiKey = process.env.OPENWEATHER_API_KEY;

        if (!apiKey || apiKey === 'YOUR_OPENWEATHER_API_KEY') {
            // Mock weather
            return res.status(200).json({
                success: true,
                data: {
                    temp: 28,
                    description: 'Partly Cloudy',
                    humidity: 60,
                    wind: 5.2
                }
            });
        }

        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
            params: {
                q: city,
                appid: apiKey,
                units: 'metric'
            }
        });

        res.status(200).json({
            success: true,
            data: {
                temp: response.data.main.temp,
                description: response.data.weather[0].description,
                icon: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
                humidity: response.data.main.humidity,
                wind: response.data.wind.speed
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
