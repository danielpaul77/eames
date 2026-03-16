const express = require('express');
const router = express.Router();
const db = require('../database');
const { verifyToken, authorize } = require('../middleware/auth');

// 1. CREATE COURSE (Allows Null Instructor)
router.post('/', verifyToken, authorize(['Admin']), async (req, res) => {
    // If instructor_id isn't sent, it will be 'null'
    const { courseCode, title, units, instructor_id = null } = req.body;
    
    try {
        const query = `INSERT INTO courses (courseCode, title, units, instructor_id) VALUES (?, ?, ?, ?)`;
        await db.execute(query, [courseCode, title, units, instructor_id]);
        res.status(201).json({ message: "Course created successfully!" });
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

// 2. VIEW ALL COURSES (Visual fix for ID and Name)
router.get('/', verifyToken, authorize(['Admin']), async (req, res) => {
    try {
        const query = `
            SELECT 
                c.course_id, 
                c.courseCode, 
                c.title, 
                c.units, 
                IFNULL(c.instructor_id, 'Unassigned') AS instructor_id, 
                IFNULL(u.fullName, 'Unassigned') AS instructorName
            FROM courses c
            LEFT JOIN users u ON c.instructor_id = u.user_id
        `;
        const [rows] = await db.execute(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

// 3. UPDATE COURSE & ASSIGN INSTRUCTOR (Admin Only)
router.put('/:oldCourseCode', verifyToken, authorize(['Admin']), async (req, res) => {
    const { courseCode, title, units, instructor_id } = req.body;
    const { oldCourseCode } = req.params;
    
    try {
        const query = `
            UPDATE courses 
            SET courseCode = ?, title = ?, units = ?, instructor_id = ? 
            WHERE courseCode = ?
        `;
        const [result] = await db.execute(query, [
            courseCode, 
            title, 
            units, 
            instructor_id, 
            oldCourseCode
        ]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Original course not found" });
        }
        
        res.json({ message: "Course and Instructor updated successfully!" });
    } catch (err) {
        res.status(500).json({ error: "Database error: " + err.message });
    }
});

module.exports = router;