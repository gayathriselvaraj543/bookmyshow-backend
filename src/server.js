
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const theaterRoutes = require('./routes/theaterRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database (non-blocking - connectDB handles retries internally)
connectDB();

// Root route
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: '🎬 BookMyShow Backend API',
    status: 'running',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      auth: 'POST /api/auth/register, /api/auth/login',
      movies: 'GET /api/movies',
      bookings: 'GET /api/bookings/user/:userId, POST /api/bookings',
      theaters: 'GET /api/theaters'
    }
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/theaters', theaterRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is running', timestamp: new Date() });
});

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  
});

module.exports = app;
