const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Homepage
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { startupName: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    const categories = await Product.distinct('category');
    const featuredProducts = await Product.find({ featured: true }).limit(3);

    res.render('index', {
      products,
      categories,
      featuredProducts,
      search: search || '',
      selectedCategory: category || 'all',
      title: 'Startup Mallz — Discover Startup Products'
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { message: 'Something went wrong.' });
  }
});

// Product detail
router.get('/product/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).render('error', { message: 'Product not found.' });

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(4);

    res.render('product', { product, related, title: product.name + ' — Startup Mallz' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { message: 'Something went wrong.' });
  }
});

module.exports = router;
