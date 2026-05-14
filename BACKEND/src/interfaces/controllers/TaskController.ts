import { Request, Response } from "express";
import { TaskServiceImpl } from "../../infrastructure/services/TaskServiceImpl";

const taskService = new TaskServiceImpl();

const validStatuses = ["pendiente", "en_progreso", "completada"];

export class TaskController {
  async create(req: Request, res: Response) {
    try {
      const { titulo, descripcion, estado, project_id } = req.body;

      if (!titulo || titulo.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "El título de la tarea es obligatorio"
        });
      }

      if (!project_id) {
        return res.status(400).json({
          success: false,
          message: "El proyecto asociado es obligatorio"
        });
      }

      if (!estado || !validStatuses.includes(estado)) {
        return res.status(400).json({
          success: false,
          message: "El estado es inválido"
        });
      }

      const task = await taskService.createTask(
        titulo.trim(),
        descripcion?.trim() || null,
        estado,
        Number(project_id)
      );

      return res.status(201).json({
        success: true,
        task
      });
    } catch (error: any) {
      console.error("Error al crear tarea:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Error al crear tarea"
      });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const estado = req.query.estado as string | undefined;

      if (estado && !validStatuses.includes(estado)) {
        return res.status(400).json({
          success: false,
          message: "El estado enviado es inválido"
        });
      }

      const tasks = await taskService.getAllTasks(estado);

      return res.status(200).json({
        success: true,
        tasks
      });
    } catch (error) {
      console.error("Error al obtener tareas:", error);
      return res.status(500).json({
        success: false,
        message: "Error al obtener tareas"
      });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const task = await taskService.getTaskById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada"
        });
      }

      return res.status(200).json({
        success: true,
        task
      });
    } catch (error) {
      console.error("Error al obtener tarea:", error);
      return res.status(500).json({
        success: false,
        message: "Error al obtener tarea"
      });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { titulo, descripcion, estado, project_id } = req.body;

      if (!titulo || titulo.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "El título de la tarea es obligatorio"
        });
      }

      if (!project_id) {
        return res.status(400).json({
          success: false,
          message: "El proyecto asociado es obligatorio"
        });
      }

      if (!estado || !validStatuses.includes(estado)) {
        return res.status(400).json({
          success: false,
          message: "El estado es inválido"
        });
      }

      const task = await taskService.updateTask(
        id,
        titulo.trim(),
        descripcion?.trim() || null,
        estado,
        Number(project_id)
      );

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada"
        });
      }

      return res.status(200).json({
        success: true,
        task
      });
    } catch (error: any) {
      console.error("Error al actualizar tarea:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Error al actualizar tarea"
      });
    }
  }

  async changeStatus(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { estado } = req.body;

      if (!estado || !validStatuses.includes(estado)) {
        return res.status(400).json({
          success: false,
          message: "El estado es inválido"
        });
      }

      const task = await taskService.changeTaskStatus(id, estado);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada"
        });
      }

      return res.status(200).json({
        success: true,
        task
      });
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      return res.status(500).json({
        success: false,
        message: "Error al cambiar estado de la tarea"
      });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const deleted = await taskService.deleteTask(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Tarea eliminada correctamente"
      });
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
      return res.status(500).json({
        success: false,
        message: "Error al eliminar tarea"
      });
    }
  }
}