import express from 'express';
import asyncHandler from 'express-async-handler';
import Product from '../models/productModel.js';
import products from '../data/products.js';

const router = express.Router();

// ✅ GET all products
router.get('/', asyncHandler(async (req, res) => {
  const allProducts = await Product.find({});
  res.json(allProducts);
}));

// ✅ Seed route
router.get('/seed', asyncHandler(async (req, res) => {
  await Product.deleteMany({});
  const createdProducts = await Product.insertMany(products);
  res.json(createdProducts);
}));

export default router;
