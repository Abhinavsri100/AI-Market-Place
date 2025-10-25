/** @format */

const express = require("express");
const router = express.Router();
const {
  expressRegisterValidationResult,
  loginUserValidator,
  userAddressValidator,
} = require("../middlewares/validator.middleware");
const { authMiddleware } = require("../middlewares/auth.middleware");
const {
  registerUser,
  loginUser,
  getCurrenctUser,
  logoutUser,
  getUserAddresses,
  addUserAddress,
} = require("../controllers/auth.controller");

router.post("/register", expressRegisterValidationResult, registerUser);
router.post("/login", loginUserValidator, loginUser);
router.get("/me", authMiddleware, getCurrenctUser);
router.get("/logout", logoutUser);
router.get("/address/me", authMiddleware, getUserAddresses);
router.post(
  "/address/me",
  authMiddleware,
  userAddressValidator,
  addUserAddress
);
module.exports = router;
