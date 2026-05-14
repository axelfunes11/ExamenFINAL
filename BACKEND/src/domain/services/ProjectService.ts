export interface ProjectService {
  createProject(nombre: string, descripcion: string | null): Promise<any>;
  getAllProjects(): Promise<any[]>;
  getProjectById(id: number): Promise<any | null>;
  updateProject(id: number, nombre: string, descripcion: string | null): Promise<any | null>;
  deleteProject(id: number): Promise<boolean>;
}