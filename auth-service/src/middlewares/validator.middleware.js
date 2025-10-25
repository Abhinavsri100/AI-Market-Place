/** @format */

const { body, validationResult } = require("express-validator");

const responseWithValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }
  next();
};
const expressRegisterValidationResult = [
  body("username")
    .isString()
    .withMessage("User name must be s string")
    .isLength({ min: 3 })
    .withMessage("User name must be 3 characters long"),
  body("email").isEmail().withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("passoword must be atleast 6 characters long"),
  body("fullName.firstName")
    .isString()
    .withMessage("first name must be a string")
    .notEmpty()
    .withMessage("first name cannot be empty"),
  body("fullName.lastName")
    .isString()
    .withMessage("last name must be a string")
    .notEmpty()
    .withMessage("last name cannot be empty"),
  responseWithValidationErrors,
];
const loginUserValidator = [
  body("username")
    .optional()
    .isString()
    .withMessage("User name must be a string")
    .isLength({ min: 3 })
    .withMessage("User Name must be atleast of 3 characters"),
  body("email").optional().isEmail().withMessage("Enter valid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("passoword must be atleast 6 characters long"),
  ,
  (req, res, next) => {
    if (!req.body.username && !req.body.email) {
      return res.status(400).json({
        message: "Either username or email must be present",
      });
    }
    responseWithValidationErrors(req, res, next);
  },
];
const userAddressValidator = [
  body("street")
    .isString()
    .withMessage("street value must be a string")
    .notEmpty(),
  body("city").isString().withMessage("city value must be a string").notEmpty(),
  body("state")
    .isString()
    .withMessage("state value must be a string")
    .notEmpty(),
  body("pincode")
    .isString()
    .withMessage("pincode value must be a string")
    .notEmpty(),
  body("country")
    .isString()
    .withMessage("country value must be a string")
    .notEmpty(),
  body("phone")
    .isString()
    .withMessage("phone value must be a string")
    .notEmpty(),
  body("isDefault")
    .optional()
    .isBoolean()
    .withMessage("isDefault value must be a boolean")
    .notEmpty(),
  responseWithValidationErrors,
];
module.exports = {
  expressRegisterValidationResult,
  loginUserValidator,
  userAddressValidator,
};
