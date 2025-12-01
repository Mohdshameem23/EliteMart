//Placing order using COD Method
const Order=require('../models/order.model');
const userModel = require('../models/user.model');
const placeOrder=async(req,res)=>{
    try{
        
        const{userId,items,amount,address}=req.body;
        if(!userId || !items || items.length===0 || !amount || !address){
            return res.json({success:false,message:"Missing required fields"});
        }
        const orderData={
            userId,
            items,
            amount,
            paymentMethod:"COD",
            payment:false,
            address,    
            date:Date.now(),
        }
        // console.log(orderData)
        const newOrder=await Order.create(orderData);
        await userModel.findByIdAndUpdate(userId,{cartData:{}},{new:true});
        res.json({success:true,message:"Order Placed Successfully",order:newOrder});
    }catch(err){
        // console.log(err);
        res.json({success:false,message:err.message});
    }
}
//Placing order using Stripe Method
const placeOrderStripe=async(req,res)=>{
}
//Placing order using Razorpay Method
const placeOrderRazorpay=async(req,res)=>{
}
//Get all orders Admin Panel
const allOrders=async(req,res)=>{
    try{
       const orders=await Order.find({});
         res.json({success:true,orders});
    }catch(err){
        // console.log(err);
        res.json({success:false,message:err.message});
    }   


}
//Get user orders
const userOrders=async(req,res)=>{
    try{
        const {userId}=req.body;
        // console.log('CHUTIYQ')
        if(!userId){
            return res.json({success:false,message:"UserId is required"});
        }
        const orders=await Order.find({userId});
        res.json({success:true,orders});
    }catch(err){
        // console.log(err);
        res.json({success:false,message:err.message});
    }
}
//update order status Admin Panel
const updateOrderStatus=async(req,res)=>{
    try{
        const {orderId,status}=req.body;
        if(!orderId || !status){
            return res.json({success:false,message:"Missing required fields"});
        }
        const order=await Order.findByIdAndUpdate(orderId,{status},{new:true});
        res.json({success:true,message:"Order status updated",order});
    }catch(err){
        // console.log(err);
        res.json({success:false,message:err.message});
    }   
    
}
module.exports={placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateOrderStatus};