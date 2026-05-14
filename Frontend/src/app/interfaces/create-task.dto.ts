export interface CreateTaskDto {
  titulo: string;
  descripcion: string | null;
  estado: 'pendiente' | 'en_progreso' | 'completada';
  project_id: number;
}