const userModel = require("../models/user.model");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email + ' '+ password);
    // 1️⃣ Find user by email
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }   // 2️⃣ Compare password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);  
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    } 
    // 3️⃣ Create JWT token
    const token = jwt.sign(
      { id: user._id }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: "7d" } // token expiry (e.g. 7 days)
    );

    // 4️⃣ Respond success
    return res.status(200).json({
      success: true,
      message: "User logged in successfully", 
      token,
           user: {
        id: user._id,
        name: user.name,  
        email: user.email,
      },
    });
  } catch (err) {
    // 5️⃣ Handle errors
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }


};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Check if user already exists
    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // 2️⃣ Validate email
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    // 3️⃣ Validate password strength
    if (!validator.isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Weak password. Use at least 8 characters, 1 uppercase, 1 number, and 1 symbol.",
      });
    }

    // 4️⃣ Hash password (⚠️ must await this!)
    const hashPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Create new user
    const newUser = await userModel.create({
      name,
      email,
      password: hashPassword,
    });
    const token = jwt.sign(
      { id: newUser._id }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: "7d" } // token expiry (e.g. 7 days)
    );
   res.json({
    success:true,
    token,
    newUser
   })
    // 6️⃣ Respond success
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    // 7️⃣ Handle errors
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const adminLogin = async (req, res) => {
  try {
  const { email, password } = req.body;
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    const token = jwt.sign(email + password, process.env.JWT_SECRET);
    // res.cookie("token",token);
    console.log(token);
    return res.json({ success: true, token, message: "Token created successfully" });
  } else {
    return res.json({ success: false, message: "Invalid credential" });
  }
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
module.exports = { loginUser, registerUser, adminLogin };
