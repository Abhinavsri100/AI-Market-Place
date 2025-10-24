/** @format */

const app = require("./src/app");
const connectDb = require("./src/db/db");
require("dotenv").config();

connectDb().then(() =>
  app.listen(3000, () => {
    console.log("Listening on 3000");
  })
);
