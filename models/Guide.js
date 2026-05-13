const mongoose = require('mongoose');

const GuideSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
    },
    image: String,
    languages: [String],
    pricePerDay: Number,
    contact: String,
    rating: {
        type: Number,
        default: 0,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
    city: String,
});

module.exports = mongoose.model('Guide', GuideSchema);
