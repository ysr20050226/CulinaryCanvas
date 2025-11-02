const express = require('express');
const connectDB = require('./config/db');
const config = require('./config/config');
const errorHandler = require('./middleware/errorHandler');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/recipes', require('./routes/recipeRoutes'));

// Error handler (should be last middleware)
app.use(errorHandler);

const PORT = config.port;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));