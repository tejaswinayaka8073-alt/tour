const axios = require('axios');

// In-memory mock database for Places
let mockPlaces = [
    { id: 1, name: 'Lalbagh Botanical Garden', city: 'Bangalore', description: 'Historic botanical garden', rating: 4.5, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 12.9507, lng: 77.5848 },
    { id: 2, name: 'Bangalore Palace', city: 'Bangalore', description: 'Royal palace inspired by Windsor Castle', rating: 4.7, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 12.9988, lng: 77.5921 },
    { id: 3, name: 'Cubbon Park', city: 'Bangalore', description: 'Lush green lung of the city', rating: 4.4, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 12.9779, lng: 77.5952 },
    { id: 4, name: 'Taj Mahal', city: 'Agra', description: 'Iconic marble mausoleum', rating: 4.9, image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa', lat: 27.1751, lng: 78.0421 },
    { id: 5, name: 'Vidhana Soudha', city: 'Bangalore', description: 'Legislative building of Karnataka', rating: 4.8, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 12.9796, lng: 77.5906 },
    { id: 6, name: 'Devarayanadurga Hills', city: 'Tumkur', description: 'Hill station with temples', rating: 4.6, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 13.3761, lng: 77.2131 },
    { id: 7, name: 'Mandaragiri Hill', city: 'Tumkur', description: 'Jain pilgrim center', rating: 4.5, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 13.2505, lng: 77.1691 },
    { id: 8, name: 'Siddaganga Mutt', city: 'Tumkur', description: 'Famous spiritual center', rating: 4.8, image: 'https://images.unsplash.com/photo-1590733440265-f9a88506169c', lat: 13.3183, lng: 77.1264 }
];
let placeIdCounter = 9;

// @desc    Get tourist places by city
// @route   GET /api/v1/places/:city
// @access  Public
exports.getPlaces = async (req, res, next) => {
    try {
        const { city } = req.params;
        const places = mockPlaces.filter(p => p.city.toLowerCase() === city.toLowerCase());
        res.status(200).json({ success: true, count: places.length, data: places });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Add new tourist place
// @route   POST /api/v1/places
// @access  Admin
exports.addPlace = async (req, res, next) => {
    try {
        const { name, city, description, image, rating } = req.body;
        
        const newPlace = {
            id: placeIdCounter++,
            name,
            city,
            description,
            image: image || 'https://images.unsplash.com/photo-1524492707947-2f85a1b39213', // default image
            rating: rating || 4.5
        };

        mockPlaces.push(newPlace);
        res.status(201).json({ success: true, data: newPlace });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
