const express = require('express');
const StudentController = require('../controllers/StudentController');
const router = express.Router();

router.post('/add/student', (req, res) => {
    StudentController.addStudent(req, res);
});

router.get("/list/page", (req, res) => {
    StudentController.listStudents(req, res);
});

router.get("/delete/student/:_id", (req, res) => {
    StudentController.deleteStudent(req, res);
});

router.get("/edit/student/page/:_id", (req, res) => {
    StudentController.openEditPage(req, res);
    // res.render('studenteditpage', {student: student});
})

router.post("/edit/student/:_id", (req, res) => {
    StudentController.editStudent(req, res);
})
module.exports = router;