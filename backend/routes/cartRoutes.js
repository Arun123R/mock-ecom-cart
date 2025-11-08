import express from "express";
import Cart from "../models/cartModel.js";
import Product from "../models/Product.js";

const router = express.Router();

// GET cart
// router.get("/", async (req, res) => {
//   const cart = await Cart.find().populate("productId");
//   const formattedCart = cart.map(item => ({
//     _id: item._id,
//     product: item.productId,
//     qty: item.qty,
//   }));
//   res.json(formattedCart);
// });

router.get('/', async (req, res) => {
  try {
    const cart = await Cart.find();
    console.log('Cart fetched:', cart);
    res.json(cart);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


// POST add to cart
router.post("/", async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ message: "Missing data" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Check if item already in cart
    let cartItem = await Cart.findOne({ product: productId });
    if (cartItem) {
      cartItem.qty += qty;
      await cartItem.save();
    } else {
      cartItem = new Cart({ product: productId, qty });
      await cartItem.save();
    }

    // Return full cart
    const cart = await Cart.find().populate("product");
    res.json({ cart }); // MUST be { cart: [...] } for frontend
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// DELETE cart item
router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  const cart = await Cart.find().populate("productId");
  const formattedCart = cart.map(i => ({ _id: i._id, product: i.productId, qty: i.qty }));
  res.json(formattedCart);
});

// POST /api/cart/checkout
router.post("/checkout", async (req, res) => {
  const { cartItems, name, email } = req.body;

  // calculate total
  let total = 0;
  for (let item of cartItems) {
    const product = await Product.findById(item.productId);
    if (!product) return res.status(404).json({ message: "Product not found" });
    total += product.price * item.qty;
  }

  // clear cart
  await Cart.deleteMany({});

  const receipt = {
    name,
    email,
    total,
    timestamp: new Date(),
  };

  res.json(receipt);
});



export default router;
