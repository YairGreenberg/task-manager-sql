import express from 'express';
import pool from './db/db.js';

const router = express.Router();

// 1. הוספת משימה לפרויקט
router.post('/', async (req, res) => {
    const { title, projectId } = req.body;
    try {
        const [result] = await pool.execute(
            'INSERT INTO tasks (title, project_id) VALUES (?, ?)',
            [title, projectId]
        );
        res.status(201).json({ id: result.insertId, title, projectId });
    } catch (err) {
        // אם ה-projectId לא קיים, ה-DB יזרוק שגיאה בגלל ה-Foreign Key
        res.status(400).json({ error: "Project not found or DB error" });
    }
});

// 2. קבלת משימות עם סינון
router.get('/', async (req, res) => {
    const { completed } = req.query; // true/false
    let sql = 'SELECT * FROM tasks';
    let params = [];

    if (completed !== undefined) {
        sql += ' WHERE is_completed = ?';
        params.push(completed === 'true' ? 1 : 0);
    }

    try {
        const [rows] = await pool.execute(sql, params);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;