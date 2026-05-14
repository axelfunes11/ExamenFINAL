import { Router } from "express";
import { ProjectController } from "../controllers/ProjectController";

const projectController = new ProjectController();
const projectRouter = Router();

projectRouter.get("/projects", (req, res) => projectController.getAll(req, res));
projectRouter.get("/projects/:id", (req, res) => projectController.getById(req, res));
projectRouter.post("/projects", (req, res) => projectController.create(req, res));
projectRouter.put("/projects/:id", (req, res) => projectController.update(req, res));
projectRouter.delete("/projects/:id", (req, res) => projectController.delete(req, res));

export default projectRouter;