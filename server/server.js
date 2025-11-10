const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});


const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
};


app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query('INSERT INTO admins (username, password) VALUES (?, ?)', [username, hashed], (err) => {
    if (err) return res.status(500).json({ message: 'Registration failed', error: err });
    res.json({ message: 'Registration successful' });
  });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.query('SELECT * FROM admins WHERE username = ?', [username], async (err, results) => {
    if (err) return res.status(500).json({ message: 'Login failed' });
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: user.id, username }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ message: 'Login successful', token });
  });
});


app.get('/students', verifyToken, (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post('/students', verifyToken, (req, res) => {
  const { name, email, course } = req.body;
  db.query('INSERT INTO students (name, email, course) VALUES (?, ?, ?)', [name, email, course], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, name, email, course });
  });
});

app.put('/students/:id', verifyToken, (req, res) => {
  const { id } = req.params;
  const { name, email, course } = req.body;
  db.query('UPDATE students SET name=?, email=?, course=? WHERE id=?', [name, email, course, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ id, name, email, course });
  });
});

app.delete('/students/:id', verifyToken, (req, res) => {
  db.query('DELETE FROM students WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Deleted successfully' });
  });
});


app.listen(process.env.PORT, () => console.log(`✅ Server running on port ${process.env.PORT}`));
