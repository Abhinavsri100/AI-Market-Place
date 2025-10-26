/** @format */

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const productRoute = require("./routes/product.route");
app.use(express.json());
app.use(cookieParser());
app.use("/api/v1/product", productRoute);

module.exports = app;
