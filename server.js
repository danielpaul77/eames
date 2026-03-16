require('dotenv').config();
const express = require('express');
const cors = require('cors'); 
const app = express();

// Imports the logic for each module
const authRoutes = require('./routes/auth'); 
const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollment'); // Added this

app.use(cors()); 
// Middleware to read JSON data sent from Postman
app.use(express.json());

// Routes
// All auth routes will start with http://localhost:3000/api/auth
app.use('/api/auth', authRoutes);

// For the Students
app.use('/api/students', studentRoutes);

// For Courses
app.use('/api/courses', courseRoutes);

// For Enrollment (Phase 4)
app.use('/api/enrollment', enrollmentRoutes); // Added this

// Test route to see if the server is ok
app.get('/', (req, res) => {
    res.send("Academic Management System API is running!");
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log("Press Ctrl+C to stop the server");
});