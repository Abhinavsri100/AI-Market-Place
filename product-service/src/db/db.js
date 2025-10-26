/** @format */

const mongoose = require("mongoose");
async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Db conected Successfully");
  } catch (e) {
    console.log("Failed Db Connection");
  }
}
module.exports = connectDb;
