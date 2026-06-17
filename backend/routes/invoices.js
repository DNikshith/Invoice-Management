
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const InvoiceSchema = new mongoose.Schema({
  customerName: String,
  amount: Number,
  date: String,
  status: String,
}, { timestamps: true });

const Invoice = mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema);
router.get('/', async (req, res) => {
  try {
    const data = await Invoice.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST create
router.post('/', async (req, res) => {
  try {
    const doc = await Invoice.create(req.body);
    res.json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// PUT update
router.put('/:id', async (req, res) => {
  try {
    const doc = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router; 
