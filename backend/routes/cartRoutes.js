const express = require("express");
const { getCart, saveCart, clearCart } = require("../controllers/cartController");

const router = express.Router();

router.get("/:sessionId", getCart);
router.put("/:sessionId", saveCart);
router.delete("/:sessionId", clearCart);

module.exports = router;
