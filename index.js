const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
app.use(bodyParser.json());

// --- CRUD ROUTES ---

// 1. CREATE: Add a new item
app.post('/items', (req, res) => {
    const { name, description } = req.body;
    const sql = `INSERT INTO items (name, description) VALUES (?, ?)`;
    db.run(sql, [name, description], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id: this.lastID, name, description });
    });
});

// 2. READ: Get all items
app.get('/items', (req, res) => {
    db.all(`SELECT * FROM items`, [], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows);
    });
});

// 3. UPDATE: Update an item by ID
app.put('/items/:id', (req, res) => {
    const { name, description } = req.body;
    const sql = `UPDATE items SET name = ?, description = ? WHERE id = ?`;
    db.run(sql, [name, description, req.params.id], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Updated successfully", changes: this.changes });
    });
});

// 4. DELETE: Remove an item by ID
app.delete('/items/:id', (req, res) => {
    db.run(`DELETE FROM items WHERE id = ?`, req.params.id, function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Deleted successfully", rowsAffected: this.changes });
    });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));