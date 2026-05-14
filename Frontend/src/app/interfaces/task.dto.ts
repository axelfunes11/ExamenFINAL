import { ProjectDto } from './project.dto';

export interface TaskDto {
  id: number;
  titulo: string;
  descripcion: string | null;
  estado: 'pendiente' | 'en_progreso' | 'completada';
  project_id: number;
  project?: ProjectDto;
  createdAt?: string;
  updatedAt?: string;
}