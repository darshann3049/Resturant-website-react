const Cart = require("../models/Cart");

async function getCart(req, res) {
  try {
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    res.json(cart || { sessionId: req.params.sessionId, items: [] });
  } catch {
    res.status(500).json({ message: "Unable to load cart." });
  }
}

async function saveCart(req, res) {
  try {
    const items = Array.isArray(req.body.items) ? req.body.items : [];
    const cart = await Cart.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { sessionId: req.params.sessionId, items },
      { new: true, runValidators: true, upsert: true }
    );

    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function clearCart(req, res) {
  try {
    const cart = await Cart.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { sessionId: req.params.sessionId, items: [] },
      { new: true, runValidators: true, upsert: true }
    );

    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getCart, saveCart, clearCart };
