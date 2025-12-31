const express = require("express");
const router = express.Router();
const auth = require("../Middleware/User");
const multer = require("multer");

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../Controllers/Product");

// Multer (memory storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ADMIN ONLY
router.post("/add", auth(true), upload.single("image"), createProduct);
router.put("/:id", auth(true), upload.single("image"), updateProduct);
router.delete("/:id", auth(true), deleteProduct);

// PUBLIC
router.get("/", getAllProducts);
router.get("/:id", getProductById);

module.exports = router;
