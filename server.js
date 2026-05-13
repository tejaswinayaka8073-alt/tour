process.on('uncaughtException', (err) => {
    console.error('CRITICAL ERROR:', err);
});

const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Set static folder
app.use(express.static(path.join(__dirname, 'public')));

// Serve HTML files from views folder
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

app.get('/map', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'map.html'));
});

app.get('/hotels', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'hotels.html'));
});

app.get('/guides', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'guides.html'));
});

app.get('/budget', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'budget.html'));
});

app.get('/budget-planner', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'budget-planner.html'));
});

app.get('/reviews', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'reviews.html'));
});

// Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/places', require('./routes/places'));
app.use('/api/v1/translate', require('./routes/translate'));
app.use('/api/v1/weather', require('./routes/weather'));
app.use('/api/v1/admin', require('./routes/admin'));

// Config route to expose API Key safely
app.get('/api/v1/config', (req, res) => {
    res.json({
        googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY
    });
});

const PORT = 8888;

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop.');
});

// Force the process to stay alive
const keepAlive = setInterval(() => {
    // This timer keeps the event loop active
}, 5000);
keepAlive.ref(); // Ensure it keeps the process alive

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
});

process.on('uncaughtException', (err) => {
    console.log(`Uncaught Exception: ${err.message}`);
});

process.on('exit', (code) => {
    console.log(`Process exited with code: ${code}`);
});
