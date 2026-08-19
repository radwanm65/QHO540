import Database from "better-sqlite3";
const db = new Database("students.db");
// Create the table if it does not already exist
db.exec(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        course TEXT NOT NULL
    )
`);

export default db;
