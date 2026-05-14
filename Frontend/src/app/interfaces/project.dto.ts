export interface ProjectDto {
  id: number;
  nombre: string;
  descripcion: string | null;
  createdAt?: string;
  updatedAt?: string;
}