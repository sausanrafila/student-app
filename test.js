const sequelize = require("./config/database");

sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL connected to Node.js");
  })
  .catch(err => {
    console.error("❌ Connection error:", err);
  });
