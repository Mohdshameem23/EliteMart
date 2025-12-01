const jwt = require("jsonwebtoken");
const adminAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization;
    console.log(token)
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }
    console.log("toke")
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    console.log(token_decode)
    if (!token_decode) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }
    next();
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
module.exports = adminAuth;
