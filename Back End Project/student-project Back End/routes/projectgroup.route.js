import express from "express";
import{
    getAllProjectGroups,
    getProjectGroupByID,
    createProjectGroup,
    updateProjectGroup,
    deleteProjectGroup,
    approveProjectGroup
} from "../services/projectgroup.service.js";

const ProjectGroupRouter = express.Router();

// GET all project groups
ProjectGroupRouter.get("/", async (req, res) => {
    const result = await getAllProjectGroups();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// PUT approve a project group by ID
ProjectGroupRouter.put("/:id/approve", async (req, res) => {
    const result = await approveProjectGroup(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// GET project group by ID
ProjectGroupRouter.get("/id/:id", async (req, res) => {
    const result = await getProjectGroupByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// POST create a new project group
ProjectGroupRouter.post("/", async (req, res) => {
    const result = await createProjectGroup(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// PUT update a project group by ID
ProjectGroupRouter.put("/id/:id", async (req, res) => {
    const result = await updateProjectGroup(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DELETE a project group by ID
ProjectGroupRouter.delete("/id/:id", async (req, res) => {
    const result = await deleteProjectGroup(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default ProjectGroupRouter;