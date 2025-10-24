/** @format */

const jwt = require("jsonwebtoken");
require("dotenv").config({ path: ".env" });
exports.authMiddleware = async (req, res, next) => {
  const token = req.cokkies.token;
  if (!token)
    return res.status(401).json({ message: "Unauthorzed token not found" });
  const decode = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
  next();
};
