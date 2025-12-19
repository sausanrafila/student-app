const Student = require("../models/Student");
const Score = require("../models/Score");
const Analyzer = require("../services/ScoreAnalyzer");

exports.home = (req, res) => {
  res.render("home");
};

exports.inputForm = (req, res) => {
  res.render("input");
};

exports.processData = async (req, res) => {
  const { name, scores } = req.body;
  const scoreArray = scores.split(",").map(Number);

  const student = await Student.create({ name });

  for (let s of scoreArray) {
    await Score.create({ value: s, StudentId: student.id });
  }

  const analyzer = new Analyzer();
  const avg = analyzer.calculate(scoreArray);
  const status = analyzer.recommendation(avg);

  res.render("result", { name, avg, status });
};

// ✅ READ
exports.listStudents = async (req, res) => {
  const students = await Student.findAll({
    include: Score,
  });

  res.render("students", { students });
};

// ✅ DELETE
exports.deleteStudent = async (req, res) => {
  const id = req.params.id;

  await Score.destroy({ where: { StudentId: id } });
  await Student.destroy({ where: { id } });

  res.redirect("/students");
};
