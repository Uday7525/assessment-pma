const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { db } = require('../db');

const router = express.Router();

router.post('/signup',
  body('name').isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;
    bcrypt.hash(password, 10).then(hashed => {
      const sql = 'INSERT INTO users (name, email, password) VALUES (?,?,?)';
      db.run(sql, [name, email, hashed], function (err) {
        if (err) {
          if (err.message.includes('UNIQUE')) return res.status(400).json({ message: 'Email already in use' });
          return res.status(500).json({ message: 'DB error' });
        }
        const user = { id: this.lastID, name, email };
        const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user });
      });
    }).catch(() => res.status(500).json({ message: 'Hashing error' }));
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
      if (err) return res.status(500).json({ message: 'DB error' });
      if (!row) return res.status(401).json({ message: 'Invalid credentials' });

      bcrypt.compare(password, row.password).then(match => {
        if (!match) return res.status(401).json({ message: 'Invalid credentials' });
        const user = { id: row.id, name: row.name, email: row.email };
        const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user });
      });
    });
  }
);

module.exports = router;
