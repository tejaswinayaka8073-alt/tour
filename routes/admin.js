const express = require('express');
const router = express.Router();
const store = require('../data/store');

// ─── PLACES ───────────────────────────────────────────
router.get('/places', (req, res) => {
    res.json({ success: true, data: store.places });
});
router.post('/places', (req, res) => {
    const { name, city, description, image, rating } = req.body;
    if (!name || !city) return res.status(400).json({ success: false, error: 'Name and city required' });
    const place = { id: store.idCounters.places++, name, city, description: description || '', image: image || 'https://images.unsplash.com/photo-1524492707947-2f85a1b39213', rating: parseFloat(rating) || 4.5 };
    store.places.push(place);
    res.json({ success: true, data: place });
});
router.delete('/places/:id', (req, res) => {
    const id = parseInt(req.params.id);
    store.places = store.places.filter(p => p.id !== id);
    res.json({ success: true });
});
router.put('/places/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const placeIndex = store.places.findIndex(p => p.id === id);
    if (placeIndex === -1) return res.status(404).json({ success: false, error: 'Place not found' });
    
    const { name, city, description, image, rating } = req.body;
    if (name) store.places[placeIndex].name = name;
    if (city) store.places[placeIndex].city = city;
    if (description !== undefined) store.places[placeIndex].description = description;
    if (image !== undefined) store.places[placeIndex].image = image;
    if (rating !== undefined) store.places[placeIndex].rating = parseFloat(rating);
    
    res.json({ success: true, data: store.places[placeIndex] });
});

// ─── GUIDES ───────────────────────────────────────────
router.get('/guides', (req, res) => {
    res.json({ success: true, data: store.guides });
});
router.post('/guides', (req, res) => {
    const { name, city, languages, pricePerDay, rating } = req.body;
    if (!name || !city) return res.status(400).json({ success: false, error: 'Name and city required' });
    const guide = { id: store.idCounters.guides++, name, city, languages: typeof languages === 'string' ? languages.split(',').map(l => l.trim()) : (languages || []), pricePerDay: parseFloat(pricePerDay) || 1000, rating: parseFloat(rating) || 4.5 };
    store.guides.push(guide);
    res.json({ success: true, data: guide });
});
router.delete('/guides/:id', (req, res) => {
    const id = parseInt(req.params.id);
    store.guides = store.guides.filter(g => g.id !== id);
    res.json({ success: true });
});

// ─── RESTAURANTS ──────────────────────────────────────
router.get('/restaurants', (req, res) => {
    res.json({ success: true, data: store.restaurants });
});
router.post('/restaurants', (req, res) => {
    const { name, city, cuisine, priceForTwo, rating, category } = req.body;
    if (!name || !city) return res.status(400).json({ success: false, error: 'Name and city required' });
    const rest = { id: store.idCounters.restaurants++, name, city, cuisine: cuisine || 'Multi-cuisine', priceForTwo: parseFloat(priceForTwo) || 500, rating: parseFloat(rating) || 4.5, category: category || 'mid' };
    store.restaurants.push(rest);
    res.json({ success: true, data: rest });
});
router.delete('/restaurants/:id', (req, res) => {
    const id = parseInt(req.params.id);
    store.restaurants = store.restaurants.filter(r => r.id !== id);
    res.json({ success: true });
});

// ─── ROOMS ────────────────────────────────────────────
router.get('/rooms', (req, res) => {
    res.json({ success: true, data: store.rooms });
});
router.post('/rooms', (req, res) => {
    const { hotelName, city, type, pricePerNight, amenities, category } = req.body;
    if (!hotelName || !city) return res.status(400).json({ success: false, error: 'Hotel name and city required' });
    const room = { id: store.idCounters.rooms++, hotelName, city, type: type || 'Standard', pricePerNight: parseFloat(pricePerNight) || 2000, amenities: typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : (amenities || []), category: category || 'mid' };
    store.rooms.push(room);
    res.json({ success: true, data: room });
});
router.delete('/rooms/:id', (req, res) => {
    const id = parseInt(req.params.id);
    store.rooms = store.rooms.filter(r => r.id !== id);
    res.json({ success: true });
});

// ─── BUDGET ANALYSIS ──────────────────────────────────
router.post('/budget-analyze', (req, res) => {
    const { amount, days = 3, city = '', members = 1 } = req.body;
    const budget = parseFloat(amount);
    const count = parseInt(members) || 1;
    if (!budget || budget < 500) return res.status(400).json({ success: false, error: 'Please enter a valid budget (min ₹500)' });

    // Decide tier (based on per-person per-day)
    const perDayPerPerson = (budget / days) / count;
    let tier = 'budget';
    if (perDayPerPerson > 6000) tier = 'luxury';
    else if (perDayPerPerson > 2500) tier = 'mid';

    // Allocations: 40% hotel, 30% food, 20% travel, 10% misc
    const hotelBudget   = Math.floor(budget * 0.40);
    const foodBudget    = Math.floor(budget * 0.30);
    const travelBudget  = Math.floor(budget * 0.20);
    const miscBudget    = Math.floor(budget * 0.10);

    // Filter by city if given
    const cityLower = city.trim().toLowerCase();
    const normalizeCity = (c) => {
        let n = c.toLowerCase();
        if (n === 'banglore' || n === 'bengaluru' || n === 'benglore') return 'bangalore';
        if (n === 'mysuru') return 'mysore';
        if (n === 'mangaluru') return 'mangalore';
        return n;
    };
    const searchCity = normalizeCity(cityLower);
    const filterCity = arr => cityLower ? arr.filter(x => normalizeCity(x.city).includes(searchCity)) : arr;

    // Recommended rooms within budget (per night × days)
    let affordableRooms = filterCity(store.rooms)
        .filter(r => r.pricePerNight * days <= hotelBudget)
        .sort((a, b) => {
            const tierOrder = { luxury: 3, mid: 2, budget: 1 };
            return (tierOrder[b.category] || 0) - (tierOrder[a.category] || 0);
        })
        .slice(0, 3);

    // Fallback: If budget is too low, just pick the absolute cheapest rooms available
    if (affordableRooms.length === 0) {
        affordableRooms = filterCity(store.rooms)
            .sort((a, b) => a.pricePerNight - b.pricePerNight)
            .slice(0, 3);
    }

    // Recommended restaurants
    const foodPerMeal = Math.floor(foodBudget / (days * 2));
    let restaurants = filterCity(store.restaurants)
        .filter(r => r.priceForTwo <= foodPerMeal * 2)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    if (restaurants.length === 0) {
        restaurants = filterCity(store.restaurants)
            .sort((a, b) => a.priceForTwo - b.priceForTwo)
            .slice(0, 4);
    }

    // Places to visit (Filter out Transport and Areas for sightseeing recommendations)
    const places = filterCity(store.places)
        .filter(p => !p.category || (p.category !== 'Transport' && p.category !== 'Area'))
        .slice(0, 4);

    // Guides (Must be within budget and in city)
    const guides = filterCity(store.guides)
        .sort((a, b) => a.pricePerDay - b.pricePerDay) // Show cheapest first
        .slice(0, 4);

    // Generate Day-wise Itinerary
    const itinerary = [];
    const selectedHotel = affordableRooms[0] || { hotelName: 'Standard Stay', type: 'Room', pricePerNight: hotelBudget/days };
    
    for (let i = 1; i <= days; i++) {
        // Pick 1-2 places and 1-2 restaurants for this day
        const dayPlaces = places.slice((i-1)*2, i*2);
        const dayRests = restaurants.slice((i-1)*2, i*2);
        
        itinerary.push({
            day: i,
            hotel: selectedHotel,
            activities: dayPlaces.map(p => ({ name: p.name, type: 'visit' })),
            meals: dayRests.map(r => ({ name: r.name, type: 'dining' })),
            summary: `Day ${i} in ${city || 'the city'} - Exploring local attractions and dining.`
        });
    }

    res.json({
        success: true,
        analysis: {
            totalBudget: budget,
            days,
            tier,
            allocation: { hotel: hotelBudget, food: foodBudget, travel: travelBudget, misc: miscBudget },
            recommendations: { rooms: affordableRooms, restaurants, places, guides },
            itinerary,
            perDaySpend: Math.round(budget / days)
        }
    });
});

// ─── BOOKINGS ──────────────────────────────────────────
router.get('/bookings', (req, res) => {
    // In a real app, we'd filter by user ID from JWT
    res.json({ success: true, data: store.bookings });
});

router.post('/bookings', (req, res) => {
    const { userId, type, itemName, details, price, city } = req.body;
    const booking = {
        id: store.idCounters.bookings++,
        userId,
        type, // 'hotel', 'guide', 'restaurant'
        itemName,
        details,
        price,
        city,
        date: new Date().toISOString(),
        status: 'Confirmed'
    };
    store.bookings.push(booking);
    res.json({ success: true, data: booking });
});

// ─── PROFIT STATS ────────────────────────────────────
router.get('/profit-stats', (req, res) => {
    const guideBookings = store.bookings.filter(b => b.type === 'guide');
    
    // Total Revenue from all guide bookings
    const totalRevenue = guideBookings.reduce((sum, b) => sum + (parseFloat(b.price) || 0), 0);
    
    // Platform Profit (e.g., 20% commission)
    const platformProfit = Math.round(totalRevenue * 0.20);
    
    // Revenue per guide
    const guideEarnings = {};
    guideBookings.forEach(b => {
        if (!guideEarnings[b.itemName]) guideEarnings[b.itemName] = 0;
        guideEarnings[b.itemName] += parseFloat(b.price) || 0;
    });

    const breakdown = Object.entries(guideEarnings).map(([name, revenue]) => ({
        name,
        revenue,
        profit: Math.round(revenue * 0.20)
    }));

    res.json({
        success: true,
        data: {
            totalRevenue,
            platformProfit,
            breakdown
        }
    });
});

module.exports = router;
