const express=require('express');
const connect=require('./config/dbConnect')
// const cloudinary=require('./config/cloudinary');
const connectCloudinary=require('./config/cloudinary');
const cookieParser = require('cookie-parser');
const app=express();
app.use(express.json());
const cors = require("cors");
app.use(cors({
      origin: "http://localhost:5173", // your frontend URL
  credentials: true,  
}));
app.use(cookieParser());
const route=require('./routes/user.routes');
const productRoute=require('./routes/product.routes');
const cartRoute=require('./routes/cart.routes');
const orderRoute=require('./routes/order.routes');
require('dotenv').config();
app.get('/',(req,res)=>{
    res.send("hello form api")
})
console.log('route', typeof route);
console.log('productRoute', typeof productRoute);
console.log('cartRoute', typeof cartRoute);
console.log('orderRoute', typeof orderRoute);
app.use('/api/user',route)
app.use('/api/product',productRoute);
app.use('/api/cart',cartRoute);
app.use('/api/order',orderRoute);
app.listen(process.env.PORT,()=>{
    connect();
    console.log(`Server is running on port ${process.env.PORT}`)
})