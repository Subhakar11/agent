const express = require('express');
const Lead = require('../models/Lead');
const router = express.Router();

// GET /api/leads/distributed
router.get('/distributed', async (req, res) => {
  try {
    const leads = await Lead.find().populate('assignedAgent');

    // Group leads by agent
    const grouped = {};
    leads.forEach((lead) => {
      const agentId = lead.assignedAgent?._id || 'unassigned';
      if (!grouped[agentId]) {
        grouped[agentId] = { agent: lead.assignedAgent || null, items: [] };
      }
      grouped[agentId].items.push(lead);
    });

    res.json({ grouped }); // <-- send grouped object
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching leads' });
  }
});

module.exports = router;
