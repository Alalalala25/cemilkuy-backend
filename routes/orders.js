const router = require('express').Router();
const Order = require('../models/Order');

// Buat order baru
router.post('/', async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.json(order);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Ambil order by buyerId
router.get('/buyer/:buyerId', async (req, res) => {
  try {
    const orders = await Order.find({ buyerId: req.params.buyerId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Ambil order by sellerId
router.get('/seller/:sellerId', async (req, res) => {
  try {
    const orders = await Order.find({ sellerId: req.params.sellerId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Update status order
router.put('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

module.exports = router;