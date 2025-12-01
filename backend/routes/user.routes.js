const express=require('express');
const { registerUser,loginUser, adminLogin } = require('../controllers/user.controller');
const router=express.Router();
router.post('/registerUser',registerUser);
router.post('/loginUser',loginUser);
router.post('/adminLogin',adminLogin);
module.exports=router;