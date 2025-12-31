const Reservation = require("../Model/Reservation");

/* =========================
   CREATE RESERVATION
========================= */
exports.createReservation = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      contact,
      date,
      time,
      peopleCount,
    } = req.body;

    // Validation
    if (
      !firstName ||
      !lastName ||
      !email ||
      !contact ||
      !date ||
      !time ||
      !peopleCount
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const reservation = await Reservation.create({
      firstName,
      lastName,
      email,
      contact,
      date,
      time,
      peopleCount,
    });

    res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      data: reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET ALL RESERVATIONS
========================= */
exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET SINGLE RESERVATION
========================= */
exports.getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   DELETE RESERVATION
========================= */
exports.deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Reservation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
