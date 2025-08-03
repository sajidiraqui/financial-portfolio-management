import express from 'express';         // Import express
import dotenv from 'dotenv';          // Import dotenv to manage environment variables
import cors from 'cors';              // Import CORS to handle cross-origin requests
import stockRoutes from './routes/stockRoutes.js';  // Import the user routes

// Load environment variables from the .env file
dotenv.config();

// Initialize the express app
const app = express();
const port = process.env.PORT || 3000;  // Port from environment variables or default to 3000

// CORS Configuration
const corsOptions = {
  origin: '*',  // Allows all origins; adjust as needed for production
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));  // Enable CORS for all routes

// Middleware to parse incoming JSON requests
app.use(express.json());

// Use the userRoutes for all routes under "/api"
app.use('/api/stocks', stockRoutes);  // Prefix with '/api/stocks' for stock routes


// Start the server and listen on the defined port
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
