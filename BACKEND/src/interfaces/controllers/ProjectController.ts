import { Request, Response } from "express";
import { ProjectServiceImpl } from "../../infrastructure/services/ProjectServiceImpl";

const projectService = new ProjectServiceImpl();

export class ProjectController {
  async create(req: Request, res: Response) {
    try {
      const { nombre, descripcion } = req.body;

      if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "El nombre del proyecto es obligatorio"
        });
      }

      const project = await projectService.createProject(
        nombre.trim(),
        descripcion?.trim() || null
      );

      return res.status(201).json({
        success: true,
        project
      });
    } catch (error) {
      console.error("Error al crear proyecto:", error);
      return res.status(500).json({
        success: false,
        message: "Error al crear proyecto"
      });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const projects = await projectService.getAllProjects();

      return res.status(200).json({
        success: true,
        projects
      });
    } catch (error) {
      console.error("Error al obtener proyectos:", error);
      return res.status(500).json({
        success: false,
        message: "Error al obtener proyectos"
      });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const project = await projectService.getProjectById(id);

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Proyecto no encontrado"
        });
      }

      return res.status(200).json({
        success: true,
        project
      });
    } catch (error) {
      console.error("Error al obtener proyecto:", error);
      return res.status(500).json({
        success: false,
        message: "Error al obtener proyecto"
      });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { nombre, descripcion } = req.body;

      if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "El nombre del proyecto es obligatorio"
        });
      }

      const project = await projectService.updateProject(
        id,
        nombre.trim(),
        descripcion?.trim() || null
      );

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Proyecto no encontrado"
        });
      }

      return res.status(200).json({
        success: true,
        project
      });
    } catch (error) {
      console.error("Error al actualizar proyecto:", error);
      return res.status(500).json({
        success: false,
        message: "Error al actualizar proyecto"
      });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const deleted = await projectService.deleteProject(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Proyecto no encontrado"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Proyecto eliminado correctamente"
      });
    } catch (error) {
      console.error("Error al eliminar proyecto:", error);
      return res.status(500).json({
        success: false,
        message: "Error al eliminar proyecto"
      });
    }
  }
}