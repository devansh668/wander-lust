const express = require('express');
const { SiteContent } = require('../models');
const { getMockData, saveMockData } = require('../db');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

const isMongo = !!process.env.MONGODB_URI;

// GET /api/content/:section - Get content for a specific section
router.get('/:section', async (req, res, next) => {
  try {
    const { section } = req.params;
    if (isMongo) {
      const content = await SiteContent.findOne({ section });
      if (!content) return res.status(404).json({ success: false, error: 'Content not found' });
      res.json({ success: true, data: content.data });
    } else {
      const db = getMockData();
      const content = (db.siteContent || []).find((c) => c.section === section);
      if (!content) return res.status(404).json({ success: false, error: 'Content not found' });
      res.json({ success: true, data: content.data });
    }
  } catch (err) {
    next(err);
  }
});

// PUT /api/content/:section (Admin only) - Update content for a section
router.put('/:section', authenticateAdmin, async (req, res, next) => {
  try {
    const { section } = req.params;
    if (isMongo) {
      const content = await SiteContent.findOneAndUpdate(
        { section },
        { data: req.body },
        { new: true, upsert: true, runValidators: true }
      );
      res.json({ success: true, data: content.data });
    } else {
      const db = getMockData();
      if (!db.siteContent) db.siteContent = [];
      const idx = db.siteContent.findIndex((c) => c.section === section);
      
      if (idx === -1) {
        db.siteContent.push({ _id: `sc_${section}`, section, data: req.body });
      } else {
        db.siteContent[idx].data = req.body;
      }
      
      saveMockData(db);
      const updated = db.siteContent.find((c) => c.section === section);
      res.json({ success: true, data: updated.data });
    }
  } catch (err) {
    next(err);
  }
});

module.exports = router;
