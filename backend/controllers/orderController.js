const Cart = require("../models/Cart");
const Order = require("../models/Order");

async function getOrders(req, res) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Unable to load orders." });
  }
}

async function createOrder(req, res) {
  try {
    const items = Array.isArray(req.body.items) ? req.body.items : [];
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      customerName: req.body.customerName,
      customerEmail: req.body.customerEmail,
      items,
      total,
    });

    if (req.body.sessionId) {
      await Cart.findOneAndUpdate(
        { sessionId: req.body.sessionId },
        { sessionId: req.body.sessionId, items: [] },
        { upsert: true }
      );
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function updateOrder(req, res) {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deleteOrder(req, res) {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    res.json({ message: "Order deleted." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getOrders, createOrder, updateOrder, deleteOrder };
