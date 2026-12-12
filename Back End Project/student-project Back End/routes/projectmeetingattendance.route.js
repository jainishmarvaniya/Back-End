import express from "express";
import{
    getAllProjectMeetingAttendance,
    getProjectMeetingAttendanceByID,
    createProjectMeetingAttendance,
    updateProjectMeetingAttendance,
    deleteProjectMeetingAttendance
} from "../services/projectmeetingattendance.service.js";

const ProjectMeetingAttendanceRouter = express.Router();

// GET all project meeting attendance records
ProjectMeetingAttendanceRouter.get("/", async (req, res) => {
    const result = await getAllProjectMeetingAttendance();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// GET project meeting attendance by ID
ProjectMeetingAttendanceRouter.get("/id/:id", async (req, res) => {
    const result = await getProjectMeetingAttendanceByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// POST create a new project meeting attendance record
ProjectMeetingAttendanceRouter.post("/", async (req, res) => {
    const result = await createProjectMeetingAttendance(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// PUT update a project meeting attendance record by ID
ProjectMeetingAttendanceRouter.put("/id/:id", async (req, res) => {
    const result = await updateProjectMeetingAttendance(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DELETE a project meeting attendance record by ID
ProjectMeetingAttendanceRouter.delete("/id/:id", async (req, res) => {
    const result = await deleteProjectMeetingAttendance(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default ProjectMeetingAttendanceRouter;