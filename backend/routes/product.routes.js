const express = require('express');
const router = express.Router();
const upload = require('../config/Multer'); // ✅ your Cloudinary Multer config
const { addProduct, removeProduct, allProductList, singleProduct } = require('../controllers/product.controller');
const adminAuth = require('../middleware/adminAuth.middleware');

// POST: /upload
router.post('/upload',adminAuth, upload.single('image'),addProduct);
router.delete('/remove/:id',adminAuth,removeProduct);
router.get('/allProduct',allProductList);
router.get('/singleProduct/:id',adminAuth,singleProduct);


module.exports = router;

