const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Student = require("./Student");

const Score = sequelize.define("Score", {
  value: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Student.hasMany(Score);
Score.belongsTo(Student);

module.exports = Score;
