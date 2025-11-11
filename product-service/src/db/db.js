/** @format */

const mongoose = require("mongoose");
async function connectDb() {
  try {
    if (process.env.NODE_ENV !== "test") {
      mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("✅ Connected to MongoDB (Product-Service)");
      });
    }
  } catch (e) {
    console.log("Failed Db Connection");
  }
}
module.exports = connectDb;
