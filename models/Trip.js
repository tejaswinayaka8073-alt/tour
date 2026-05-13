const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    destination: String,
    startDate: Date,
    endDate: Date,
    budget: {
        total: Number,
        hotel: { type: Number, default: 0 },
        food: { type: Number, default: 0 },
        travel: { type: Number, default: 0 },
        guide: { type: Number, default: 0 },
        entryFees: { type: Number, default: 0 },
    },
    items: [{
        name: String,
        cost: Number,
        category: String,
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Trip', TripSchema);
