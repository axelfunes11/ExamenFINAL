import { Project } from "./ProjectModel";
import { Task } from "./TaskModel";

export const registerModels = () => {
  Project.hasMany(Task, {
    foreignKey: "project_id",
    as: "tasks",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  });

  Task.belongsTo(Project, {
    foreignKey: "project_id",
    as: "project",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  });

  return {
    Project,
    Task
  };
};