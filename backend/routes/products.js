import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ Seed route — insert sample products if DB empty
router.get("/seed", async (req, res) => {
  const sampleProducts = [
    { name: "Laptop", price: 70000 },
    { name: "Phone", price: 25000 },
    { name: "Headphones", price: 3000 },
    { name: "Smart Watch", price: 5000 },
    { name: "Keyboard", price: 1200 },
    { name: "Mouse", price: 800 },
  ];

  await Product.deleteMany({});
  const products = await Product.insertMany(sampleProducts);
  res.send(products);
});

// ✅ Normal products route
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;
