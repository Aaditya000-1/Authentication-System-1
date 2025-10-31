const express = require('express');
const router = express.Router();
const User = require('../models/User');

// LOGIN route with debug information
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: 'Both username and password are required.' });

  try {
    // Debug: Find by username first
    const user = await User.findOne({ username });
    if (!user) {
      console.log(`No user found for username: ${username}`); // Debug
      return res.status(401).json({ message: 'Invalid username or password.' });
    }
    if (user.password !== password) {
      console.log(`Incorrect password for username: ${username}`); // Debug
      return res.status(401).json({ message: 'Invalid username or password.' });
    }
    return res.json({ message: 'Login successful!', user: { username: user.username } });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

// REGISTER route
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: 'Both username and password are required.' });

  try {
    if (await User.findOne({ username }))
      return res.status(409).json({ message: 'Username already exists.' });

    const newUser = await User.create({ username, password });
    return res.json({ message: 'User registered successfully!', user: { username: newUser.username } });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;
