import express from "express";
import Staff from "../models/staff.model.js";
import {
    getAllStaff,
    getStaffByID,
    createStaff,
    deleteStaff,
    updateStaff,
    checkLogin,
    getStaffByName,
    checkStaffLogin
} from "../services/staff.service.js";

const routestaff = express.Router();

// Specific routes BEFORE parameterized routes
routestaff.post("/login", async (req, res) => {
  try {
    const data = await checkStaffLogin(req.body);
    res.send(data);
  } catch (error) {
    res.status(500).send({
      error: true,
      message: "Server error. Please try again."
    });
  }
});

// get all staff
routestaff.get("/", async (req, res) => {
    const result = await getAllStaff();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// get staff by name
routestaff.get("/name/:name", async (req, res) => {
    const data = await getStaffByName(req.params.name);
    res.send(data);
});

routestaff.post("/", async (req, res) => {
    const result = await createStaff(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routestaff.get("/id/:id", async (req, res) => {
    const result = await getStaffByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routestaff.put("/id/:id", async (req, res) => {
    const result = await updateStaff(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routestaff.delete("/id/:id", async (req, res) => {
    const result = await deleteStaff(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

//staff registration route
routestaff.post("/register", async (req, res) => {

  try {

    const newStaff = new Staff({
      StaffID: req.body.StaffID,
      StaffName: req.body.StaffName,
      Phone: req.body.Phone,
      Email: req.body.Email,
      Description: req.body.Description,
      Password: req.body.Password,
      Created: new Date(),
      Modified: new Date()
    });

    await newStaff.save();

    res.json({
      message: "Staff Registered Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error while registering staff"
    });
  }

});
export default routestaff;

