/** @format */

const express = require("express");
const cookirParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const app = express();
app.use(express.json());
app.use(cookirParser());
app.use("/api/v1/auth", authRoutes);

module.exports = app;
