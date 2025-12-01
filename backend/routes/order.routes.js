const express=require('express');
const router=express.Router();
const { placeOrder, userOrders, allOrders, updateOrderStatus, placeOrderStripe, placeOrderRazorpay } = require('../controllers/orderController');
const adminAuth = require('../middleware/adminAuth.middleware');
const authUser = require('../middleware/auth.js');
//admin featuers
router.post('/list',adminAuth,allOrders);
router.post('/status',adminAuth,updateOrderStatus);
//Payment features
router.post('/place',authUser,placeOrder);
router.post('/stripe',authUser,placeOrderStripe);
router.post('/razorpay',authUser,placeOrderRazorpay);
//user features
router.post('/userOrders',authUser,userOrders);
module.exports=router;