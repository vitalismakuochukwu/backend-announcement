const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const announcementRoutes = require('./routes/announcementRoutes');


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/announcements', require('./routes/announcementRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));


// 404 Handler (Route Not Found)
app.use((req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

// Health Check Route
app.get('/', (req, res) => {
  res.send('Backend Server is Running! 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});