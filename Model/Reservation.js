const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    serialId: {
      type: Number,
      unique: true,
      required: false,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    contact: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    peopleCount: {
      type: Number,
      required: true,
      min: 1,
      max: 20, // you can change this limit
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);
