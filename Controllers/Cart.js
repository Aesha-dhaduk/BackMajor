const Cart = require("../Model/Cart");
const Product = require("../Model/Product");

/* =========================
   ADD TO CART
========================= */
exports.addToCart = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { productId, quantity } = req.body;
    const userId = req.user._id;

    if (!productId || quantity < 1 || quantity > 10) {
      return res.status(400).json({
        success: false,
        message: "Invalid product or quantity (1–10 allowed)",
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [], cartTotal: 0 });

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      const newQty = cart.items[itemIndex].quantity + quantity;

      if (newQty > 10) {
        return res.status(400).json({
          success: false,
          message: "Maximum quantity limit is 10",
        });
      }

      cart.items[itemIndex].quantity = newQty;
      cart.items[itemIndex].totalPrice = newQty * product.price;
    } else {
      cart.items.push({
        productId: product._id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity,
        totalPrice: product.price * quantity,
      });
    }

    cart.cartTotal = cart.items.reduce(
      (sum, item) => sum + item.totalPrice,
      0
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET CART
========================= */
exports.getCart = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id });

    res.status(200).json({
      success: true,
      cart: cart || { items: [], cartTotal: 0 },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   UPDATE QUANTITY
========================= */
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const productId = req.params.id;
    const userId = req.user._id;

    if (quantity < 1 || quantity > 10) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be between 1 and 10",
      });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (i) => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    item.quantity = quantity;
    item.totalPrice = quantity * item.price;

    cart.cartTotal = cart.items.reduce(
      (sum, i) => sum + i.totalPrice,
      0
    );

    await cart.save();

    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* =========================
   REMOVE ITEM
========================= */
exports.removeItem = async (req, res) => {
  try {
    const productId = req.params.id;
    const userId = req.user._id;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (i) => i.productId.toString() !== productId
    );

    cart.cartTotal = cart.items.reduce(
      (sum, i) => sum + i.totalPrice,
      0
    );

    await cart.save();

    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* =========================
   CLEAR CART
========================= */
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user._id });

    res.json({
      success: true,
      message: "Cart cleared",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
