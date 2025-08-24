const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Agent = require('../models/Agent');
const bcrypt = require('bcryptjs');

// Create agent
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) return res.status(400).json({ message: 'All fields required' });
    const existing = await Agent.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Agent with email exists' });
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const agent = new Agent({ name, email, phone, password: hashed });
    await agent.save();
    res.json({ message: 'Agent created', agent: { id: agent._id, name: agent.name, email: agent.email, phone: agent.phone } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all agents
router.get('/', auth, async (req, res) => {
  try {
    const agents = await Agent.find().select('-password');
    res.json({ agents });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
