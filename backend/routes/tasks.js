const express = require('express');
const auth = require('../middleware/authMiddleware');
const { db } = require('../db');

const router = express.Router();

// Create
router.post('/', auth, (req, res) => {
  const { title, description, status } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });

  const sql = 'INSERT INTO tasks (user_id, title, description, status) VALUES (?,?,?,?)';
  db.run(sql, [req.user.id, title, description || '', status || 'pending'], function (err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ id: this.lastID, title, description, status: status || 'pending' });
  });
});

// Read with search & filter
router.get('/', auth, (req, res) => {
  const q = req.query.q || '';
  const status = req.query.status;
  let sql = 'SELECT * FROM tasks WHERE user_id = ?';
  const params = [req.user.id];
  if (q) { sql += ' AND title LIKE ?'; params.push(`%${q}%`); }
  if (status) { sql += ' AND status = ?'; params.push(status); }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(rows);
  });
});

// Update
router.put('/:id', auth, (req, res) => {
  const { title, description, status } = req.body;
  const sql = 'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?';
  db.run(sql, [title, description, status, req.params.id, req.user.id], function (err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Updated' });
  });
});

// Delete
router.delete('/:id', auth, (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ? AND user_id = ?', [req.params.id, req.user.id], function (err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  });
});

module.exports = router;
