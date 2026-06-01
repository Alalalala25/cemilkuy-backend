const router = require('express').Router();
const Product = require('../models/Product');

// GET semua produk
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// GET produk by seller
router.get('/seller/:sellerId', async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.params.sellerId });
    res.json(products);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// POST tambah produk (Create)
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// PUT edit produk (Update)
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// DELETE hapus produk (Delete)
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

module.exports = router;