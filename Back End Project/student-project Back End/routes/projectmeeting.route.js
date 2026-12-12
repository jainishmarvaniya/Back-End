import express from "express";
import{
    getAllProjectMeetings,
    getProjectMeetingByID,
    createProjectMeeting,
    updateProjectMeeting,
    deleteProjectMeeting,
    updateProjectMeetingStatus
} from "../services/projectmeeting.service.js";

const ProjectMeetingRouter = express.Router();

// GET all project meetings
ProjectMeetingRouter.get("/", async (req, res) => {
    const result = await getAllProjectMeetings();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

//update meeting status by id
ProjectMeetingRouter.put("/id/:id/status", async (req, res) => {
  const { status } = req.body;

  const data = await updateProjectMeetingStatus(req.params.id, status);

  res.json({ success: true, message: "Status updated", data });
});


// GET project meeting by ID
ProjectMeetingRouter.get("/id/:id", async (req, res) => {
    const result = await getProjectMeetingByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// POST create a new project meeting
ProjectMeetingRouter.post("/", async (req, res) => {
    const result = await createProjectMeeting(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// PUT update a project meeting by ID
ProjectMeetingRouter.put("/id/:id", async (req, res) => {
    const result = await updateProjectMeeting(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DELETE a project meeting by ID
ProjectMeetingRouter.delete("/id/:id", async (req, res) => {
    const result = await deleteProjectMeeting(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default ProjectMeetingRouter;
