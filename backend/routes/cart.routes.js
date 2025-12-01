// routes/cart.routes.js
const express = require('express');
const { addToCart, updateCart, getUserCart } = require('../controllers/cart.controller');
const router = express.Router();

router.post('/addCart', addToCart);
router.post('/updateCart', updateCart);
router.post('/getUserCart', getUserCart);

module.exports = router;
