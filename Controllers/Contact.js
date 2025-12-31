const Contact = require("../Model/Contact");

/* =========================
   SEND CONTACT (USER / PUBLIC)
========================= */
exports.sendContact = async (req, res) => {
  try {
    const { name, email, contact, address, comment } = req.body;

    if (!name || !email || !contact || !address || !comment) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const contactData = {
      name,
      email,
      contact,
      address,
      comment,
    };

    // if user logged in, attach userId
    if (req.user && req.user._id) {
      contactData.userId = req.user._id;
    }

    const newContact = await Contact.create(contactData);

    res.status(201).json({
      success: true,
      message: "Your message has been sent to admin",
      data: newContact,
    });
  } catch (error) {
    console.error("sendContact Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET ALL CONTACTS (ADMIN ONLY)
========================= */
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .populate("userId", "_id firstName email");

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("getAllContacts Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   DELETE CONTACT (ADMIN ONLY)
========================= */
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    console.error("deleteContact Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
