const jwt = require("jsonwebtoken");
const UserModel = require("../models/User");
const userAuth = async (req, res, next) => {
  // read the token from the request cookies
  const { token } = req.cookies;
  // validate the token
  try {
    const isTokenValid = await jwt.verify(token, "your_jwt_secret_key");
    if (!isTokenValid) {
      throw new Error("Invalid token");
    }
    const { id, role } = isTokenValid;
    const user = await UserModel.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    req.user = user; // attach user info to request object
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized: " + error.message });
  }
};

module.exports = {
  userAuth,
};
