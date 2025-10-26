/** @format */

const express = require("express");
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage });
const router = express.Router();
const { createProduct } = require("../controllers/product.controller");
const { createProductValidator } = require("../middlewares/product.validators");
const createAuthMiddleware = require("../middlewares/auth.middleware");

router.post(
  "/create",
  createAuthMiddleware(["admin", "seller"]),
  upload.array("image1", 5),
  createProductValidator,
  createProduct
);
module.exports = router;
