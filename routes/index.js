const express = require("express");
const router = express.Router();
const controller = require("../controllers/StudentController");

router.get("/", controller.home);
router.get("/input", controller.inputForm);
router.post("/result", controller.processData);

// CRUD
router.get("/students", controller.listStudents);
router.get("/students/delete/:id", controller.deleteStudent);

module.exports = router;
