const userModel = require('../models/user.model');

// -------------------- ADD TO CART --------------------
const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;
    if (!userId || !itemId) {
      return res.json({ success: false, message: "Missing fields" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) return res.json({ success: false, message: "User not found" });

    let cartData = userData.cartData || {};
    const chosenSize = size || "default";

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][chosenSize] = (cartData[itemId][chosenSize] || 0) + 1;

    await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });

    res.json({ success: true, message: "Added To Cart" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message });
  }
};


// -------------------- UPDATE CART --------------------
// controllers/cart.controller.js

const updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body;

    if (!userId || !itemId) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) return res.json({ success: false, message: "User not found" });

    let cartData = userData.cartData || {};
    const chosenSize = size || "default";

    if (!cartData[itemId] || !cartData[itemId][chosenSize]) {
      return res.json({ success: false, message: "Item not found in cart" });
    }

    // Update quantity
    cartData[itemId][chosenSize] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });

    res.json({ success: true, message: "Cart updated successfully" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message });
  }
};

// -------------------- GET USER CART --------------------
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.json({ success: false, message: "Missing userId" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) return res.json({ success: false, message: "User not found" });

    const cartData = userData.cartData || {};

    res.json({ success: true, cartData });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message });
  }
};

module.exports={ addToCart, updateCart, getUserCart };
