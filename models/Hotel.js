const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
    },
    city: String,
    image: String,
    rating: Number,
    pricePerNight: Number,
    address: String,
    contact: String,
    location: {
        type: {
            type: String,
            enum: ['Point'],
        },
        coordinates: {
            type: [Number],
            index: '2dsphere',
        },
    },
});

module.exports = mongoose.model('Hotel', HotelSchema);
