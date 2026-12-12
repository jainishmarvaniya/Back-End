import express from "express";
import Student from "../models/student.model.js";
import {
    getAllStudents,
    getStudentByID,
    createStudent,
    deleteStudent,
    updateStudent,
    getStudentsByDepartment,
    checkLogin,
    getStudentByName,
    checkStudentLogin
} from "../services/student.service.js";

const routeStudent = express.Router();

// Login route
routeStudent.post("/login", async (req, res) => {
  try {
    const data = await checkStudentLogin(req.body);
    res.send(data);
  } catch (error) {
    res.status(500).send({
      error: true,
      message: "Server error. Please try again."
    });
  }
});

// GET all students
routeStudent.get("/", async (req, res) => {
    const result = await getAllStudents();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// get student by id
routeStudent.get("/id/:id", async (req, res) => {
    const result = await getStudentByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// get students by department
routeStudent.get("/department/:department", async (req, res) => {
    const data = await getStudentsByDepartment(req.params.department);
    res.send(data);
});

// get students by name
routeStudent.get("/name/:name", async (req, res) => {
    const data = await getStudentByName(req.params.name);
    res.send(data);
});

routeStudent.post("/", async (req, res) => {
    const result = await createStudent(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routeStudent.delete("/id/:id", async (req, res) => {
    const result = await deleteStudent(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routeStudent.put("/id/:id", async (req, res) => {
    const result = await updateStudent(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

//student registration route
routeStudent.post("/register", async (req, res) => {

  try {

    const newStudent = new Student({
      StudentID: req.body.StudentID,
      StudentName: req.body.StudentName,
      Phone: req.body.Phone,
      Email: req.body.Email,
      Description: req.body.Description,
      Password: req.body.Password,
      Department: req.body.Department,
      Created: new Date(),
      Modified: new Date()
    });

    await newStudent.save();

    res.json({
      message: "Student Registered Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error while registering student"
    });
  }

});
export default routeStudent;