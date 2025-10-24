/** @format */

const express = require("express");
const router = express.Router();
const {
  expressRegisterValidationResult,
  loginUserValidator,
} = require("../middlewares/validator.middleware");
const { authMiddleware } = require("../middlewares/auth.middleware");
const {
  registerUser,
  loginUser,
  getCurrenctUser,
  logoutUser,
} = require("../controllers/auth.controller");

router.post("/register", expressRegisterValidationResult, registerUser);
router.post("/login", loginUserValidator, loginUser);
router.get("/me", authMiddleware, getCurrenctUser);
router.get("/logout", logoutUser);
module.exports = router;
