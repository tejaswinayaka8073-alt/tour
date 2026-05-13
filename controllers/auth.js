const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory mock database for demo purposes (bypasses MongoDB requirement)
let mockUsers = [];
let mockIdCounter = 1;

// Helper to mock the User model
const createMockUser = async (name, email, password, role = 'user') => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = {
        _id: String(mockIdCounter++),
        name,
        email,
        password: hashedPassword,
        role,
        getSignedJwtToken: function() {
            return jwt.sign({ id: this._id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '30d' });
        },
        matchPassword: async function(enteredPassword) {
            return await bcrypt.compare(enteredPassword, this.password);
        }
    };
    mockUsers.push(user);
    return user;
};

// Create a default admin user
createMockUser('Admin User', 'admin@planner.com', 'admin123', 'admin');

// @desc    Register user
// @route   POST /api/v1/auth/register
// @access  Public
exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const existingUser = mockUsers.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'User already exists' });
        }

        // Create user
        const user = await createMockUser(name, email, password);

        sendTokenResponse(user, 200, res);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Please provide an email and password' });
        }

        // Check for user
        const user = mockUsers.find(u => u.email === email);

        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        sendTokenResponse(user, 200, res);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
    // Create token
    const token = user.getSignedJwtToken();

    res.status(statusCode)
        .json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
};

// @desc    Get current logged in user
// @route   POST /api/v1/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
    const user = mockUsers.find(u => u._id === req.user.id);

    if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({
        success: true,
        data: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
};
