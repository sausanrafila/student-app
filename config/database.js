const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "student_db",     // nama database
  "root",           // username
  "Sausansausan05", 
  {
    host: "localhost",
    dialect: "mysql",
  }
);

module.exports = sequelize;
