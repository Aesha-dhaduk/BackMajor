const express = require("express");
const router = express.Router();

const {
  sendContact,
  getAllContacts,
  deleteContact,
} = require("../Controllers/Contact");

const auth = require("../Middleware/User");

// PUBLIC / USER
router.post("/send", auth(false), sendContact);

// ADMIN ONLY
router.get("/", auth(true), getAllContacts);
router.delete("/:id", auth(true), deleteContact);

module.exports = router;
6