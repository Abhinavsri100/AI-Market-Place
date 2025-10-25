/** @format */

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    requred: true,
    unique: true,
  },
  email: {
    type: String,
    requred: true,
    unique: true,
  },
  password: {
    type: String,
    // select: false,
  },
  fullName: {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
  },
  role: {
    type: String,
    enum: ["user", "seller"],
    default: "user",
  },
  addresses: [
    {
      street: String,
      city: String,
      state: String,
      pincode: String,
      country: String,
      phone: String,
      isDefault: Boolean,
    },
  ],
});
const userModel = mongoose.model("user", userSchema);
module.exports = userModel;
