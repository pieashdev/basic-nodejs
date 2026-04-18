const sqlite3 = require('sqlite3').verbose();

// Create/Open the local database file
const db = new sqlite3.Database('./local_store.db', (err) => {
    if (err) {
        console.error("Error opening database:", err.message);
    } else {
        console.log("Connected to the local SQLite database.");
        db.run(`CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT
        )`);
    }
});

module.exports = db;