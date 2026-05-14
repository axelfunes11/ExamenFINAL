import { Router } from "express";
import { TaskController } from "../controllers/TaskController";

const taskController = new TaskController();
const taskRouter = Router();

taskRouter.get("/tasks", (req, res) => taskController.getAll(req, res));
taskRouter.get("/tasks/:id", (req, res) => taskController.getById(req, res));
taskRouter.post("/tasks", (req, res) => taskController.create(req, res));
taskRouter.put("/tasks/:id", (req, res) => taskController.update(req, res));
taskRouter.patch("/tasks/:id/status", (req, res) => taskController.changeStatus(req, res));
taskRouter.delete("/tasks/:id", (req, res) => taskController.delete(req, res));

export default taskRouter;