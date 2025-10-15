const express = require('express');
const auth = require('../middleware/authMiddleware');
const { db } = require('../db');
const bcrypt = require('bcrypt');

const router = express.Router();

// get profile
router.get('/me', auth, (req, res) => {
  db.get('SELECT id, name, email, created_at FROM users WHERE id = ?', [req.user.id], (err, row) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(row);
  });
});

// update profile (name or password)
router.put('/me', auth, (req, res) => {
  const { name, password } = req.body;
  if (!name && !password) return res.status(400).json({ message: 'Nothing to update' });

  if (password) {
    bcrypt.hash(password, 10).then(hashed => {
      db.run('UPDATE users SET name = COALESCE(?, name), password = ? WHERE id = ?', [name, hashed, req.user.id], function (err) {
        if (err) return res.status(500).json({ message: 'DB error' });
        res.json({ message: 'Updated' });
      });
    });
  } else {
    db.run('UPDATE users SET name = ? WHERE id = ?', [name, req.user.id], function (err) {
      if (err) return res.status(500).json({ message: 'DB error' });
      res.json({ message: 'Updated' });
    });
  }
});

module.exports = router;
