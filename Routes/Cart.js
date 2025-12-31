const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
  clearCart,
} = require("../Controllers/Cart");

const auth = require("../Middleware/User");

// 🔒 ALL CART ROUTES REQUIRE LOGIN
router.post("/add", auth(), addToCart);
router.get("/", auth(), getCart);          // ✅ FIXED
router.put("/:id", auth(), updateQuantity);
router.delete("/clear", auth(), clearCart);
router.delete("/:id", auth(), removeItem);

module.exports = router;
