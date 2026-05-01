const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { isAdmin } = require('../middleware/auth');

// Login page
router.get('/login', (req, res) => {
  if (req.session.isAdmin) return res.redirect('/admin/dashboard');
  res.render('admin/login', { error: null, title: 'Admin Login — Startup Mallz' });
});

// Login POST
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    req.session.isAdmin = true;
    const returnTo = req.session.returnTo || '/admin/dashboard';
    delete req.session.returnTo;
    return res.redirect(returnTo);
  }
  res.render('admin/login', { error: 'Invalid credentials.', title: 'Admin Login — Startup Mallz' });
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

// Dashboard
router.get('/dashboard', isAdmin, async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  const total = products.length;
  const featured = products.filter(p => p.featured).length;
  res.render('admin/dashboard', { products, total, featured, title: 'Dashboard — Startup Mallz Admin' });
});

// Add product form
router.get('/add-product', isAdmin, (req, res) => {
  res.render('admin/product-form', {
    product: null,
    action: '/admin/add-product',
    formTitle: 'Add New Product',
    title: 'Add Product — Startup Mallz Admin'
  });
});

// Add product POST
router.post('/add-product', isAdmin, async (req, res) => {
  try {
    const { name, image, description, shortDescription, price, buyLink, startupName, category, featured } = req.body;
    await Product.create({
      name, image, description, shortDescription, price,
      buyLink, startupName,
      category: category || 'General',
      featured: featured === 'on'
    });
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    res.render('admin/product-form', {
      product: req.body,
      action: '/admin/add-product',
      formTitle: 'Add New Product',
      error: 'Failed to add product. Please check all fields.',
      title: 'Add Product — Startup Mallz Admin'
    });
  }
});

// Edit product form
router.get('/edit/:id', isAdmin, async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.redirect('/admin/dashboard');
  res.render('admin/product-form', {
    product,
    action: `/admin/edit/${product._id}`,
    formTitle: 'Edit Product',
    title: 'Edit Product — Startup Mallz Admin'
  });
});

// Edit product POST
router.post('/edit/:id', isAdmin, async (req, res) => {
  try {
    const { name, image, description, shortDescription, price, buyLink, startupName, category, featured } = req.body;
    await Product.findByIdAndUpdate(req.params.id, {
      name, image, description, shortDescription, price,
      buyLink, startupName,
      category: category || 'General',
      featured: featured === 'on'
    });
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    const product = await Product.findById(req.params.id);
    res.render('admin/product-form', {
      product,
      action: `/admin/edit/${req.params.id}`,
      formTitle: 'Edit Product',
      error: 'Failed to update product.',
      title: 'Edit Product — Startup Mallz Admin'
    });
  }
});

// Delete product
router.get('/delete/:id', isAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/admin/dashboard');
});

module.exports = router;
