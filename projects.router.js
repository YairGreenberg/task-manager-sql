import express from 'express';
import pool from './db.js';

const router = express.Router();

// 1. יצירת פרויקט
router.post('/', async (req, res) => {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    try {
        const [result] = await pool.execute(
            'INSERT INTO projects (name, description) VALUES (?, ?)',
            [name, description]
        );
        res.status(201).json({ id: result.insertId, name, description });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. קבלת כל הפרויקטים + חיפוש + ספירת משימות
router.get('/', async (req, res) => {
    const search = req.query.search || ''; // שליפת פרמטר החיפוש מה-URL
    
    try {
        // שאילתה שגם מחפשת וגם סופרת כמה משימות יש לכל פרויקט
        const sql = `
            SELECT p.*, COUNT(t.id) as taskCount 
            FROM projects p 
            LEFT JOIN tasks t ON p.id = t.project_id 
            WHERE p.name LIKE ? 
            GROUP BY p.id`;
        
        const [rows] = await pool.execute(sql, [`%${search}%`]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;