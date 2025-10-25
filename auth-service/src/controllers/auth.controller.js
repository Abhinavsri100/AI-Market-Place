/** @format */

const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const redis = require("../db/redis");
exports.registerUser = async (req, res) => {
  const {
    username,
    email,
    password,
    fullName: { firstName, lastName },
    role,
    address,
  } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "User name, email and password are required",
    });
  }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (!!isUserAlreadyExists) {
    return res.status(409).json({
      message: "User Already Exists",
    });
  }
  const hash = await bcrypt.hash(password, 10);
  const createUser = await userModel.create({
    username: username,
    email: email,
    password: hash,
    fullName: { firstName: firstName, lastName: lastName },
    role: role,
    addresses: address,
  });

  const token = await jwt.sign(
    {
      is: createUser._id,
      email: createUser.email,
      username: createUser.username,
      role: createUser.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    maxAge: 24 * 60 * 60 * 1000,
  });
  return res.status(201).json({
    message: "User registered successfully",
    user: {
      username: username,
      email: email,
      password: hash,
      fullName: { firstName: firstName, lastName: lastName },
      role: role,
      addresses: address,
    },
  });
};
exports.loginUser = async (req, res) => {
  const { username = "", email = "", password } = req.body;
  const existingUser = await userModel.findOne({
    $or: [{ email }, { username }],
  });
  if (!existingUser) {
    return res.status(401).json({ message: "Invalid login credentials" });
  }
  if (!(await bcrypt.compare(password, existingUser.password))) {
    return res.status(401).json({
      message: "Please enter correct passowrd",
    });
  }
  const token = jwt.sign(
    {
      is: existingUser._id,
      email: existingUser.email,
      username: existingUser.username,
      role: existingUser.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token);
  return res.status(200).json({
    message: "User logged in Successfully",
  });
};
exports.logoutUser = async (req, res) => {
  const token = req.cookies.token;
  if (token) {
    await redis.set(`blacklist:${token}`, true, "EX", 24 * 60 * 60);
  }
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
  });
  return res.status(200).json({ message: "Logged Out successfully" });
};

exports.getCurrenctUser = async (req, res) => {};

exports.getUserAddresses = async (req, res) => {
  const user_id = req.user.id;
  const user = await userModel.findOne({ _id: user_id });
  if (!user)
    return res.status(401).json({
      messgae: "User not found",
    });
  return res.status(200).json({
    message: "User addresses fetched successfully",
    addresses: user.addresses,
  });
};

exports.addUserAddress = async (req, res) => {
  const {
    street,
    city,
    state = null,
    pincode,
    country,
    phone = null,
    isDefault = false,
  } = req.body;
  if (!street || !city || !pincode) {
    return res.status(400).json({ message: "Required address fields missing" });
  }
  const user_id = req.user.id;
  const user = await userModel.findOne({ _id: user_id });
  if (isDefault) {
    user.addresses.forEach((addr) => (addr.isDefault = false));
  }
  if (!user)
    return res.status(401).json({
      messgae: "User not found",
    });
  user.addresses.push({
    street,
    city,
    state,
    pincode,
    country,
    phone,
    isDefault,
  });
  await user.save();
  return res.status(201).json({
    message: "User address added successfully",
    address: user.addresses[user.addresses.length - 1],
  });
};
exports.deleteUserAddress = async (req, res) => {
  const { addressId } = req.params;
  const user_id = req.user.id;
  const isAddressExist = await userModel.findOne({
    _id: user_id,
    "addresses._id": addressId,
  });
  if (!isAddressExist)
    return res.status(404).json({
      message: "address you want to delete not found",
    });

  const updatedUser = await userModel.findOneAndUpdate(
    { _id: user_id },
    {
      $pull: {
        addresses: {
          _id: addressId,
        },
      },
    },
    { new: true }
  );
  return res.status(200).json({
    message: "User address deleted successfully",
    addresses: updatedUser.addresses,
  });
};
