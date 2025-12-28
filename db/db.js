import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'password', // שנה לסיסמה 
    database: 'projects_db',
    waitForConnections: true,
    connectionLimit: 10
});

export const initDB = async () => {
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL UNIQUE,
                description TEXT
            )
        `);

        await pool.execute(`
            CREATE TABLE IF NOT EXISTS tasks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(100) NOT NULL,
                is_completed TINYINT DEFAULT 0,
                project_id INT,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
            )
        `);
        console.log("Database & Tables initialized!");
    } catch (err) {
        console.error("Error initializing DB:", err.message);
    }
};

export default pool;