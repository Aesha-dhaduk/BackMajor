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
app.use(cors())

app.use("/user", UserRoute);
app.use("/products",ProductRoute );
app.use("/cart",CartRoute );
app.use("/reservation",ReservationRoute );
app.use("/contact",ContactRoute );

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


