const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const Lead = require('../models/Lead');
const Agent = require('../models/Agent');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// POST /api/upload/leads
router.post('/leads', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        // Fetch first 5 agents for distribution
        const agents = await Agent.find().limit(5);
        if (agents.length < 5) {
          return res.status(400).json({ message: 'At least 5 agents required for distribution' });
        }

        // Save leads and assign agents in round-robin
        for (let i = 0; i < results.length; i++) {
          const assignedAgent = agents[i % agents.length];
          await Lead.create({
            firstName: results[i].firstName || results[i].FirstName || 'Unknown',
            phone: results[i].phone || results[i].Phone || '',
            notes: results[i].notes || results[i].Notes || '',
            originalIndex: i,
            assignedAgent: assignedAgent._id
          });
        }

        // Delete the uploaded file after processing
        fs.unlinkSync(req.file.path);

        res.json({ message: 'CSV uploaded & leads saved', count: results.length });
      })
      .on('error', (err) => {
        console.error('CSV parse error:', err);
        res.status(500).json({ message: 'Error parsing CSV file' });
      });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/upload/leads/distributed
router.get('/leads/distributed', async (req, res) => {
  try {
    const leads = await Lead.find().populate('assignedAgent');

    const grouped = {};
    leads.forEach(lead => {
      const id = lead.assignedAgent?._id || 'unassigned';
      if (!grouped[id]) grouped[id] = { agent: lead.assignedAgent, items: [] };
      grouped[id].items.push({
        id: lead._id,
        firstName: lead.firstName,
        phone: lead.phone,
        notes: lead.notes,
      });
    });

    res.json({ grouped });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching leads' });
  }
});

module.exports = router;
