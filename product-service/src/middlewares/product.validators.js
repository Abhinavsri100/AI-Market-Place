/** @format */

const { body, validationResult } = require("express-validator");

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation Error in Product",
      errors: errors.array(),
    });
  }
  next();
}

// Validator array for createProduct
const createProductValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("amount")
    .notEmpty()
    .withMessage("Amount is required")
    .isNumeric()
    .withMessage("Amount must be a number"),

  body("currency")
    .optional()
    .isString()
    .withMessage("Currency must be a string"),

  handleValidationErrors,
];

module.exports = { createProductValidator };
