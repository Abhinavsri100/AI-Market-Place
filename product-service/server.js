/** @format */

const app = require("./src/app");
const connectDb = require("./src/db/db");
require("dotenv").config();

connectDb().then(() => {
  app.listen(3001, () => {
    console.log("listening on port 3001");
  });
});
