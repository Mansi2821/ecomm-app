const express = require("express");
const Cart = require("../models/Cart");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Get cart for logged-in user
router.get("/", verifyToken, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate("items.item");

    if (!cart) {
      return res.json({ items: [], totalPrice: 0 });
    }

    // Ensure total is always correct
    let total = 0;
    cart.items.forEach((i) => {
      total += (i.item?.price || 0) * i.quantity;
    });
    cart.totalPrice = total;
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error("Cart fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Add item to cart
router.post("/add", verifyToken, async (req, res) => {
  const { itemId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    const existing = cart.items.find(
      (i) => i.item.toString() === itemId
    );

    if (existing) {
      existing.quantity += quantity || 1;
    } else {
      cart.items.push({ item: itemId, quantity: quantity || 1 });
    }

    // Recalculate total
    let total = 0;
    cart.items.forEach((i) => {
      total += (i.item?.price || 0) * i.quantity;
    });
    cart.totalPrice = total;

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error("Cart add error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Remove item from cart
router.delete("/remove/:id", verifyToken, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.json({ items: [], totalPrice: 0 });
    }

    cart.items = cart.items.filter(
      (i) => i.item.toString() !== req.params.id
    );

    // Recalculate total
    let total = 0;
    cart.items.forEach((i) => {
      total += (i.item?.price || 0) * i.quantity;
    });
    cart.totalPrice = total;

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error("Cart remove error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
