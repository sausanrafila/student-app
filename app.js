const express = require("express");
const bodyParser = require("body-parser");
const sequelize = require("./config/database");
const expressLayouts = require("express-ejs-layouts");

require("./models/Student");
require("./models/Score");

const routes = require("./routes");

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layout");

app.use("/", routes);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});
