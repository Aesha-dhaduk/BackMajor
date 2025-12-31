const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },

    // nnn
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [1, "Price cannot be negative"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    image: {
      type: String,
      required: [true, "Image is required"],
    },

    // ✅ Reference User model (CORRECT)
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // 🔥 MUST match User model name
      required: true,
    },
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);
