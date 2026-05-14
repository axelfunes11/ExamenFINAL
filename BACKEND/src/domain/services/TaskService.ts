export interface TaskService {
  createTask(
    titulo: string,
    descripcion: string | null,
    estado: "pendiente" | "en_progreso" | "completada",
    project_id: number
  ): Promise<any>;

  getAllTasks(estado?: string): Promise<any[]>;
  getTaskById(id: number): Promise<any | null>;

  updateTask(
    id: number,
    titulo: string,
    descripcion: string | null,
    estado: "pendiente" | "en_progreso" | "completada",
    project_id: number
  ): Promise<any | null>;

  changeTaskStatus(
    id: number,
    estado: "pendiente" | "en_progreso" | "completada"
  ): Promise<any | null>;

  deleteTask(id: number): Promise<boolean>;
}