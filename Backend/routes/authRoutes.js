const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const router = express.Router();


// Signup
router.post('/signup', async (req,res)=>{
const { username, password } = req.body;
try {
const existing = await User.findOne({ username });
if (existing) return res.status(400).json({ message: 'User already exists' });


const hash = await bcrypt.hash(password, 10);
const user = await User.create({ username, password: hash });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
res.json({ token });
} catch (err) {
res.status(500).json({ message: 'Error creating user' });
}
});


// Login
router.post('/login', async (req,res)=>{
const { username, password } = req.body;
try {
const user = await User.findOne({ username });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const valid = await bcrypt.compare(password, user.password);
if (!valid) return res.status(400).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
res.json({ token });
} catch (err) {
res.status(500).json({ message: 'Error logging in' });
}
});


module.exports = router;