const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database'); 
const { verifyToken } = require('../middleware/auth'); 

// 1. REGISTRATION (RESTRICTED TO ADMIN ONLY)
router.post('/register', verifyToken, async (req, res) => {
    if (!req.user || req.user.role !== 'Admin') {
        return res.status(403).json({ 
            error: "Access denied. Only Admins can register new users." 
        });
    }

    const { full_name, email, password, role } = req.body;

    const roleMapping = { "Admin": 1, "Registrar": 2, "Instructor": 3, "Student": 4 };
    const roleId = roleMapping[role] || 4; 

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Uses your actual DB columns: fullName, userName, user_password
        const query = 'INSERT INTO users (fullName, userName, user_password, role_id) VALUES (?, ?, ?, ?)';
        await db.execute(query, [full_name, email, hashedPassword, roleId]);

        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        console.error("REGISTRATION ERROR:", err.message);
        res.status(400).json({ error: "Database error or user already exists." });
    }
});

// 2. LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const sql = `
            SELECT u.*, r.role_name 
            FROM users u 
            JOIN roles r ON u.role_id = r.role_id 
            WHERE u.userName = ?`;
            
        const [rows] = await db.execute(sql, [email]);
        const user = rows[0];

        if (!user) return res.status(400).json({ error: "User not found" });

        const isMatch = await bcrypt.compare(password, user.user_password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

        // Generate token
        const token = jwt.sign(
            { id: user.user_id, name: user.fullName, role: user.role_name }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ token, name: user.fullName, role: user.role_name, message: "Login successful!" });
    } catch (err) {
        console.error("LOGIN ERROR:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});

// 3. PROTECTED PROFILE ROUTE
router.get('/profile', verifyToken, (req, res) => {
    res.json({
        success: true,
        user: req.user,
        message: "You have accessed a protected route with a valid token!"
    });
});

module.exports = router;