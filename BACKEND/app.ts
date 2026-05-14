import express from "express";
import cors from "cors";
import projectRouter from "./src/interfaces/routes/ProjectRoutes";
import taskRouter from "./src/interfaces/routes/TaskRoutes";

export const app = express();

app.use(cors({
  origin: "http://localhost:4200"
}));

app.use(express.json());

app.use("/api", projectRouter);
app.use("/api", taskRouter);