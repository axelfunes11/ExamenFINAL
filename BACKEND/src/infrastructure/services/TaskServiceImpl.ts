import { TaskService } from "../../domain/services/TaskService";
import { Task } from "../models/TaskModel";
import { Project } from "../models/ProjectModel";

export class TaskServiceImpl implements TaskService {
  async createTask(
    titulo: string,
    descripcion: string | null,
    estado: "pendiente" | "en_progreso" | "completada",
    project_id: number
  ) {
    const project = await Project.findByPk(project_id);

    if (!project) {
      throw new Error("El proyecto asociado no existe");
    }

    const task = await Task.create({
      titulo,
      descripcion,
      estado,
      project_id
    });

    return task.get();
  }

  async getAllTasks(estado?: string) {
    const whereClause = estado ? { estado } : undefined;

    const tasks = await Task.findAll({
      where: whereClause,
      include: [
        {
          model: Project,
          as: "project",
          attributes: ["id", "nombre", "descripcion"]
        }
      ],
      order: [["id", "DESC"]]
    });

    return tasks.map(task => task.get({ plain: true }));
  }

  async getTaskById(id: number) {
    const task = await Task.findByPk(id, {
      include: [
        {
          model: Project,
          as: "project",
          attributes: ["id", "nombre", "descripcion"]
        }
      ]
    });

    return task ? task.get({ plain: true }) : null;
  }

  async updateTask(
    id: number,
    titulo: string,
    descripcion: string | null,
    estado: "pendiente" | "en_progreso" | "completada",
    project_id: number
  ) {
    const task = await Task.findByPk(id);

    if (!task) return null;

    const project = await Project.findByPk(project_id);

    if (!project) {
      throw new Error("El proyecto asociado no existe");
    }

    task.titulo = titulo;
    task.descripcion = descripcion;
    task.estado = estado;
    task.project_id = project_id;

    await task.save();

    return task.get();
  }

  async changeTaskStatus(
    id: number,
    estado: "pendiente" | "en_progreso" | "completada"
  ) {
    const task = await Task.findByPk(id);

    if (!task) return null;

    task.estado = estado;
    await task.save();

    return task.get();
  }

  async deleteTask(id: number) {
    const task = await Task.findByPk(id);

    if (!task) return false;

    await task.destroy();
    return true;
  }
}