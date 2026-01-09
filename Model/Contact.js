const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    contact: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    comment: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ['unread', 'read'],
      default: 'unread',
    },

    // optional: track user (if logged in)
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
