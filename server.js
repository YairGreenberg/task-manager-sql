import express from 'express';
import { initDB } from './db.js';
import projectRouter from './projects.router.js';
import taskRouter from './tasks.router.js';

const app = express();
app.use(express.json());

// מפעילים את הפונקציה שיוצרת את הטבלאות בבסיס הנתונים
initDB();

app.use('/api/projects', projectRouter);
app.use('/api/tasks', taskRouter);

app.listen(3000, () => console.log("Server running on port 3000"));