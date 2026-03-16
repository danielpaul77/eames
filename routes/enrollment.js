const express = require('express');
const router = express.Router();
const db = require('../database');
const { verifyToken, authorize } = require('../middleware/auth');

// 1. ENROLL STUDENT
router.post('/enroll', verifyToken, authorize(['Admin']), async (req, res) => {
    const { student_id, courseCode } = req.body;
    try {
        const query = `INSERT INTO enrollment (student_id, courseCode) VALUES (?, ?)`;
        await db.execute(query, [student_id, courseCode]);
        res.status(201).json({ message: "Student enrolled successfully!" });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: "Duplicate enrollment detected!" });
        }
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

// 2. DROP COURSE (Update Status)
router.patch('/drop', verifyToken, authorize(['Admin']), async (req, res) => {
    const { student_id, courseCode } = req.body;
    try {
        const query = `UPDATE enrollment SET status = 'Dropped' WHERE student_id = ? AND courseCode = ?`;
        const [result] = await db.execute(query, [student_id, courseCode]);
        if (result.affectedRows === 0) return res.status(404).json({ error: "No enrollment found." });
        res.json({ message: "Course dropped successfully." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. VIEW ENROLLED COURSES (Updated to match your DB columns)
router.get('/:student_id', verifyToken, authorize(['Admin', 'Student']), async (req, res) => {
    try {
        const query = `
            SELECT 
                e.enrollment_id,
                e.student_id,
                s.fullName,         -- This matches image_4fbec3.png
                e.courseCode,
                c.title AS courseTitle,
                c.units,
                e.status
            FROM enrollment e
            JOIN students s ON e.student_id = s.student_id
            JOIN courses c ON e.courseCode = c.courseCode
            WHERE e.student_id = ?
        `;
        const [rows] = await db.execute(query, [req.params.student_id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: "No enrollments found for this student." });
        }
        
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

module.exports = router;