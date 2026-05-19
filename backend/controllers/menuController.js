const MenuItem = require("../models/MenuItem");

async function getMenuItems(req, res) {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Unable to load menu items." });
  }
}

async function createMenuItem(req, res) {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function updateMenuItem(req, res) {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: "Menu item not found." });
    }

    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deleteMenuItem(req, res) {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Menu item not found." });
    }

    res.json({ message: "Menu item deleted." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem };
