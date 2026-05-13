const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
        trim: true,
    },
    city: {
        type: String,
        required: [true, 'Please add a city'],
    },
    description: String,
    image: String,
    category: {
        type: [String],
        enum: ['Park', 'Museum', 'Palace', 'Beach', 'Temple', 'Shopping', 'Other'],
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
    entryFee: Number,
    openingHours: String,
    location: {
        type: {
            type: String,
            enum: ['Point'],
        },
        coordinates: {
            type: [Number],
            index: '2dsphere',
        },
        address: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Place', PlaceSchema);
