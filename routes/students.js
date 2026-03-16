const express = require('express');
const router = express.Router();
const db = require('../database');
const { verifyToken, authorize } = require('../middleware/auth');

// 1. CREATE STUDENT (Admin Only)
router.post('/', verifyToken, authorize(['Admin']), async (req, res) => {
    const { user_id, student_id, fullName, email, yearLevel, program } = req.body;
    try {
        const query = `INSERT INTO students (user_id, student_id, fullName, email, yearLevel, program, studentStatus) 
                       VALUES (?, ?, ?, ?, ?, ?, 'Active')`;
        await db.execute(query, [user_id, student_id, fullName, email, yearLevel, program]);
        res.status(201).json({ message: "Student record created successfully by Admin!" });
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

// 2. VIEW STUDENT (Admin Only)
router.get('/:id', verifyToken, authorize(['Admin']), async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM students WHERE student_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: "Student not found" });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. UPDATE STUDENT (Admin Only)
router.put('/:id', verifyToken, authorize(['Admin']), async (req, res) => {
    const { fullName, email, yearLevel, program } = req.body;
    try {
        const query = `UPDATE students SET fullName = ?, email = ?, yearLevel = ?, program = ? WHERE student_id = ?`;
        await db.execute(query, [fullName, email, yearLevel, program, req.params.id]);
        res.json({ message: "Student record updated successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. DEACTIVATE (Admin Only - Soft Delete)
router.patch('/:id/deactivate', verifyToken, authorize(['Admin']), async (req, res) => {
    try {
        const query = 'UPDATE students SET studentStatus = "Inactive" WHERE student_id = ?';
        const [result] = await db.execute(query, [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: "Student not found" });
        res.json({ message: "Student status set to Inactive." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. ACTIVATE (Admin Only)
router.patch('/:id/activate', verifyToken, authorize(['Admin']), async (req, res) => {
    try {
        const query = 'UPDATE students SET studentStatus = "Active" WHERE student_id = ?';
        const [result] = await db.execute(query, [req.params.id]);
        
        if (result.affectedRows === 0) return res.status(404).json({ error: "Student not found" });
        
        res.json({ message: "Student record reactivated successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 6. VIEW ALL STUDENTS (Admin Only)
router.get('/', verifyToken, authorize(['Admin']), async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM students');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

module.exports = router;