const express = require("express");
const router = express.Router();

const {
  createReservation,
  getAllReservations,
  getReservationById,
  deleteReservation,
} = require("../Controllers/Reservation");


router.post("/book", createReservation);
router.get("/", getAllReservations);
router.get("/:id", getReservationById);
router.delete("/:id", deleteReservation);

module.exports = router;
