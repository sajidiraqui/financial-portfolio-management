import mysql from 'mysql2';       // Import mysql2 for database connection
import dotenv from 'dotenv';      // Import dotenv for environment variables

// Load environment variables
dotenv.config();

// Create a connection to the MySQL database
const db = mysql.createConnection({
  host: process.env.DB_HOST,      // Database host
  user: process.env.DB_USER,      // Database user
  password: process.env.DB_PASSWORD,  // Database password
  database: process.env.DB_NAME   // Database name
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to the database');
});

export default db;  // Export the connection for use in other files
