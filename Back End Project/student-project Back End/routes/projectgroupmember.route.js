import express from "express";
import{
    getAllProjectGroupMembers,
    getProjectGroupMemberByID,
    createProjectGroupMember,
    updateProjectGroupMember,
    deleteProjectGroupMember
} from "../services/projectgroupmember.service.js";

const ProjectGroupMemberRouter = express.Router();

// GET all project group members
ProjectGroupMemberRouter.get("/", async (req, res) => {
    const result = await getAllProjectGroupMembers();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// GET project group member by ID
ProjectGroupMemberRouter.get("/id/:id", async (req, res) => {
    const result = await getProjectGroupMemberByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// POST create a new project group member
ProjectGroupMemberRouter.post("/", async (req, res) => {
    const result = await createProjectGroupMember(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// PUT update a project group member by ID
ProjectGroupMemberRouter.put("/id/:id", async (req, res) => {
    const result = await updateProjectGroupMember(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

// DELETE a project group member by ID
ProjectGroupMemberRouter.delete("/id/:id", async (req, res) => {
    const result = await deleteProjectGroupMember(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default ProjectGroupMemberRouter;