import express from "express";
import {
  getAllProjectTypes,
  getProjectTypeByID,
  createProjectType,
  deleteProjectType,
  updateProjectType,
  searchProjectTypes
} from "../services/projectType.service.js";
const routeProjectType = express.Router();


routeProjectType.get("/search", async (req, res) => {
  const queryParams = {
    n: req.query.q || "",
    page: req.query.page || 1,
    limit: req.query.limit || 5,
  };
  const result = await searchProjectTypes(queryParams);
  res.send(result);
});

routeProjectType.get("/", async (req, res) => {
    const result = await getAllProjectTypes();
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routeProjectType.get("/id/:id", async (req, res) => {
    const result = await getProjectTypeByID(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});


routeProjectType.post("/", async (req, res) => {
    const result = await createProjectType(req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routeProjectType.delete("/id/:id", async (req, res) => {
    const result = await deleteProjectType(req.params.id);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

routeProjectType.put("/id/:id", async (req, res) => {
    const result = await updateProjectType(req.params.id, req.body);
    if (result.error) return res.status(400).send(result);
    res.send(result);
});

export default routeProjectType;
