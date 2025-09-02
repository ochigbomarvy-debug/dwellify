// Import required packages
const express = require('express');         // Web framework for building APIs
const cors = require('cors');               // Enables frontend-backend communication
require('dotenv').config();                 // Loads environment variables from .env
const connectDB = require('./config/db');   // MongoDB connection function

// Initialize Express app
const app = express();

// Apply middleware
app.use(cors());                            // Allow cross-origin requests
app.use(express.json());                    // Parse incoming JSON payloads



// Connect to MongoDB
connectDB();                                // Establish database connection

// ✅ Import and mount auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// ✅ Import and mount apartment routes
const apartmentRoutes = require('./routes/apartmentRoutes');
app.use('/api/apartments', apartmentRoutes);


// Root route for testing
app.get('/', (req, res) => {
  res.send('✅ Dwellify backend is running!');
});

// Debug route
app.get('/debug', (req, res) => {
  res.send('✅ Debug route is working');
});


//commentRoutes
const commentRoutes = require('./routes/commentRoutes');
app.use('/api/comments', commentRoutes);

//escrowRoutes
const escrowRoutes = require('./routes/escrowRoutes');
app.use('/api/escrow', escrowRoutes);



// Optional fallback route for debugging
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found', path: req.originalUrl });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
