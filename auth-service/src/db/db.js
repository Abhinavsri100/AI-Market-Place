/** @format */

const mongoose = require("mongoose");
async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected successfully");
  } catch (e) {
    console.log("Db Connectionm Failed", e);
  }
}
module.exports = connectDb;
