/** @format */
const jwt = require("jsonwebtoken");
require("dotenv").config();
function createAuthMiddleware(roles = ["user"]) {
  return function authMiddleware(req, res, next) {
    const token =
      req.cookies?.token || req.headers?.authorization?.split(" ")[1];
    console.log(req.headers);
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!roles.includes(decoded.role)) {
      return res.status(401).json({
        message: "Route is restricted",
      });
    }
    req.user = decoded;
    next();
  };
}
module.exports = createAuthMiddleware;
