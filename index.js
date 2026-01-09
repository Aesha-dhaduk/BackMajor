const express = require("express");
const mongoose = require("mongoose");
const UserRoute = require("./Routes/User");
const ProductRoute = require("./Routes/Product");
const CartRoute = require("./Routes/Cart");
const ReservationRoute = require("./Routes/Reservation");
const ContactRoute = require("./Routes/Contact");
require('dotenv').config();
const cookieParser = require('cookie-parser')
const cors = require("cors");

const app = express();

/* 🔑 REQUIRED MIDDLEWARE */
app.use(express.json());
app.use(cookieParser())
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  preflightContinue: false
}));

app.use("/user", UserRoute);
app.use("/products",ProductRoute );
app.use("/cart",CartRoute );
app.use("/reservation",ReservationRoute );
app.use("/contact",ContactRoute );

// Add reservation routes directly
app.post("/api/reservation/book", async (req, res) => {
  const Reservation = require("./Model/Reservation");
  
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

    // Get the next sequential ID
    const lastReservation = await Reservation.findOne().sort({ serialId: -1 });
    const nextSerialId = lastReservation && lastReservation.serialId ? lastReservation.serialId + 1 : 1;

    const reservation = await Reservation.create({
      serialId: nextSerialId,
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
    console.error('Reservation creation error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.get("/api/reservation/", async (req, res) => {
  const Reservation = require("./Model/Reservation");
  
  try {
    const reservations = await Reservation.find().sort({ serialId: 1 });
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
});

app.delete("/api/reservation/:id", async (req, res) => {
  const Reservation = require("./Model/Reservation");
  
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
      message: "Reservation deleted and IDs updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Add contact routes directly
app.post("/api/contact/send", async (req, res) => {
  const Contact = require("./Model/Contact");
  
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
});

app.get("/api/contact/", async (req, res) => {
  const Contact = require("./Model/Contact");
  
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 });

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
});

app.delete("/api/contact/:id", async (req, res) => {
  const Contact = require("./Model/Contact");
  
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
});

app.patch("/api/contact/:id/read", async (req, res) => {
  const Contact = require("./Model/Contact");
  
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message marked as read",
      data: contact,
    });
  } catch (error) {
    console.error("markAsRead Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.patch("/api/contact/:id/unread", async (req, res) => {
  const Contact = require("./Model/Contact");
  
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'unread' },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message marked as unread",
      data: contact,
    });
  } catch (error) {
    console.error("markAsUnread Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Add a test route
app.get("/test", (req, res) => {
  res.json({ message: "Server is working!" });
});

mongoose
  .connect(process.env.DB_CONNECTION_STRING)
  .then(() => {
    console.log("DB CONNECTED SUCCESSFULLY");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(process.env.PORT, () => {
  console.log("server is running");
});




// const express = require("express")
// const { default: mongoose } = require("mongoose")
// require('dotenv').config()
// const UserRoute = require('./route/user')
// const CardRoute = require('./route/card')
// const ProductRoute = require('./route/product')
// const cookieParser = require('cookie-parser')
// const cors = require("cors");

// const app = express()
// app.use(express.json())
// app.use(express.urlencoded({extended: false}));//join fronted and backend
// app.use(cookieParser())
// app.use(cors())



// app.use('/user',UserRoute)
// app.use('/card',CardRoute)
// app.use('/product',ProductRoute)
// mongoose.connect(process.env.DB_CONNECTION_STRING).then(()=>{
//     console.log('DB CONNECTED SUCCESSFULLY');
// })
// .catch((err)=>{
//     console.log(err);
// })

// app.listen(process.env.PORT,() =>{
//     console.log('server is running');
// })


