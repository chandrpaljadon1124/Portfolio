const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');

router.post('/track', async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    const { page } = req.body;

    await Visitor.create({ ip, userAgent, page });

    const totalVisits = await Visitor.countDocuments();
    res.json({ success: true, totalVisits });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

router.get('/count', async (req, res) => {
  try {
    const totalVisits = await Visitor.countDocuments();
    res.json({ success: true, totalVisits });
  } catch (error) {
    res.status(500).json({ success: false, totalVisits: 0 });
  }
});

module.exports = router;
