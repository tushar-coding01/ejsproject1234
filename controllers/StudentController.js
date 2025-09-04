const Student = require('../models/Student');

async function addStudent(req, res) {
    
    try {
        console.log(req.body, ": req.body");
        let student = new Student(req.body);
        await student.save();
        console.log("Student Added Successfully");
        let students = await Student.find({});
        res.render('studentlist', {
            students: students
        });
    } catch (error) {
        console.log(error);
    }
}

async function listStudents(req, res) {
    try {
        let students = await Student.find({});
        res.render('studentlist', {
            students: students
        }); 
    } catch (error) {
        console.log(error);
    }
}

async function deleteStudent(req, res){
    try {
        let studentId = req.params._id;
        console.log(studentId,'deleteStudent');
        await Student.deleteOne({_id: studentId});
        let students = await Student.find({});
        res.render('welcomeadmin', {
            students: students
        });
    } catch (error) {
        console.log(error);
    }
}

async function openEditPage(req, res) {
    try {
        let studentId = req.params._id;
        console.log(studentId);
        let student = await Student.findOne({_id: studentId});
        if(student) {
            res.render('studenteditpage', {
                student: student
            });
        } else {
            res.render("/");
        }
        
    } catch (error) {
        console.log(error);
    }
}


// /edit/student/:id
async function editStudent(req, res){
    try {
        const studentId = req.params._id;
        console.log(studentId, 'editStudent');
        let student = await Student.findOne({ _id: studentId });
        if(student) {
            console.log(req.body, "req.body");
            // update the details
            student.rollNo = req.body.rollNo;
            student.studentName = req.body.studentName;
            student.fatherName = req.body.fatherName;
            student.course = req.body.course;
            student.branch = req.body.branch;
            student.yearOfAdmission = req.body.yearOfAdmission;
            await student.save();
            console.log("Student details updated successfully");
            let students = await Student.find({});
            res.render('welcomeadmin', {
                students: students
            });
        } else {
            console.log("Student not found.... ");
        }
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    addStudent,
    listStudents,
    deleteStudent,
    openEditPage,
    editStudent
}