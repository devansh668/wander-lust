const express = require('express');
const { Package } = require('../models');
const { getMockData, saveMockData } = require('../db');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

const isMongo = !!process.env.MONGODB_URI;

// GET /api/packages - List all packages
router.get('/', async (req, res, next) => {
  try {
    if (isMongo) {
      const packages = await Package.find({});
      res.json({ success: true, data: packages });
    } else {
      const db = getMockData();
      res.json({ success: true, data: db.packages || [] });
    }
  } catch (err) {
    next(err);
  }
});

// POST /api/packages (Admin only)
router.post('/', authenticateAdmin, async (req, res, next) => {
  try {
    if (isMongo) {
      const newPkg = new Package(req.body);
      await newPkg.save();
      res.status(201).json({ success: true, data: newPkg });
    } else {
      const db = getMockData();
      const newPkg = { _id: `pkg_${Date.now()}`, ...req.body };
      if (!db.packages) db.packages = [];
      db.packages.push(newPkg);
      saveMockData(db);
      res.status(201).json({ success: true, data: newPkg });
    }
  } catch (err) {
    next(err);
  }
});

// PUT /api/packages/:id (Admin only)
router.put('/:id', authenticateAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isMongo) {
      const pkg = await Package.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
      if (!pkg) return res.status(404).json({ success: false, error: 'Package not found' });
      res.json({ success: true, data: pkg });
    } else {
      const db = getMockData();
      if (!db.packages) db.packages = [];
      const idx = db.packages.findIndex((p) => p._id === id);
      if (idx === -1) return res.status(404).json({ success: false, error: 'Package not found' });
      
      db.packages[idx] = { ...db.packages[idx], ...req.body };
      saveMockData(db);
      res.json({ success: true, data: db.packages[idx] });
    }
  } catch (err) {
    next(err);
  }
});

// DELETE /api/packages/:id (Admin only)
router.delete('/:id', authenticateAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isMongo) {
      const pkg = await Package.findByIdAndDelete(id);
      if (!pkg) return res.status(404).json({ success: false, error: 'Package not found' });
      res.json({ success: true, data: {} });
    } else {
      const db = getMockData();
      if (!db.packages) db.packages = [];
      const idx = db.packages.findIndex((p) => p._id === id);
      if (idx === -1) return res.status(404).json({ success: false, error: 'Package not found' });
      
      db.packages.splice(idx, 1);
      saveMockData(db);
      res.json({ success: true, data: {} });
    }
  } catch (err) {
    next(err);
  }
});

module.exports = router;
