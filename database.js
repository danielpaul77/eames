const mysql = require('mysql2');
require('dotenv').config();

// 1. Create the pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// 2. Test the connection immediately using the 'pool' variable
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to MySQL/SQLYog.');
        connection.release();
    }
});

// 3. Export it as 'db' so your other files can use it
const db = pool.promise();
module.exports = db;