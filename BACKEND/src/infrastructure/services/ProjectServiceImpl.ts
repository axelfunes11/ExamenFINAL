import { ProjectService } from "../../domain/services/ProjectService";
import { Project } from "../models/ProjectModel";
import { Task } from "../models/TaskModel";

export class ProjectServiceImpl implements ProjectService {
  async createProject(nombre: string, descripcion: string | null) {
    const project = await Project.create({
      nombre,
      descripcion
    });

    return project.get();
  }

  async getAllProjects() {
    const projects = await Project.findAll({
      include: [
        {
          model: Task,
          as: "tasks"
        }
      ],
      order: [["id", "DESC"]]
    });

    return projects.map(project => project.get({ plain: true }));
  }

  async getProjectById(id: number) {
    const project = await Project.findByPk(id, {
      include: [
        {
          model: Task,
          as: "tasks"
        }
      ]
    });

    return project ? project.get({ plain: true }) : null;
  }

  async updateProject(id: number, nombre: string, descripcion: string | null) {
    const project = await Project.findByPk(id);

    if (!project) return null;

    project.nombre = nombre;
    project.descripcion = descripcion;
    await project.save();

    return project.get();
  }

  async deleteProject(id: number) {
    const project = await Project.findByPk(id);

    if (!project) return false;

    await project.destroy();
    return true;
  }
}