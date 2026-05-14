import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ProjectService } from '../../services/project';
import { TaskService } from '../../services/task';
import { ProjectDto } from '../../interfaces/project.dto';
import { TaskDto } from '../../interfaces/task.dto';

@Component({
  selector: 'app-taskflow-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './taskflow-page.html',
  styleUrls: ['./taskflow-page.css']
})
export class TaskflowPageComponent implements OnInit {
  projectForm: FormGroup;
  taskForm: FormGroup;

  projects: ProjectDto[] = [];
  tasks: TaskDto[] = [];

  selectedStatus: string = 'todos';

  statusOptions = [
    { value: 'pendiente', label: 'Pendiente' },
    { value: 'en_progreso', label: 'En progreso' },
    { value: 'completada', label: 'Completada' }
  ];

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private taskService: TaskService
  ) {
    this.projectForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['']
    });

    this.taskForm = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: [''],
      estado: ['pendiente', Validators.required],
      project_id: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProjects();
    this.loadTasks();
  }

  loadProjects(): void {
    this.projectService.getAll().subscribe({
      next: (res: any) => {
        this.projects = res.projects || [];
      },
      error: (err: any) => {
        console.error('Error cargando proyectos:', err);
      }
    });
  }

  loadTasks(): void {
    this.taskService.getAll(this.selectedStatus).subscribe({
      next: (res: any) => {
        this.tasks = res.tasks || [];
      },
      error: (err: any) => {
        console.error('Error cargando tareas:', err);
      }
    });
  }

  saveProject(): void {
    if (this.projectForm.invalid) return;

    const payload = {
      nombre: this.projectForm.value.nombre?.trim(),
      descripcion: this.projectForm.value.descripcion?.trim() || null
    };

    this.projectService.create(payload).subscribe({
      next: () => {
        this.projectForm.reset({
          nombre: '',
          descripcion: ''
        });
        this.loadProjects();
      },
      error: (err: any) => {
        console.error('Error creando proyecto:', err);
      }
    });
  }

  saveTask(): void {
    if (this.taskForm.invalid) return;

    const payload = {
      titulo: this.taskForm.value.titulo?.trim(),
      descripcion: this.taskForm.value.descripcion?.trim() || null,
      estado: this.taskForm.value.estado,
      project_id: Number(this.taskForm.value.project_id)
    };

    this.taskService.create(payload).subscribe({
      next: () => {
        this.taskForm.reset({
          titulo: '',
          descripcion: '',
          estado: 'pendiente',
          project_id: ''
        });
        this.loadTasks();
      },
      error: (err: any) => {
        console.error('Error creando tarea:', err);
      }
    });
  }

  onFilterChange(value: string): void {
    this.selectedStatus = value;
    this.loadTasks();
  }

  changeTaskStatus(taskId: number, estado: 'pendiente' | 'en_progreso' | 'completada'): void {
    this.taskService.changeStatus(taskId, { estado }).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err: any) => {
        console.error('Error cambiando estado:', err);
      }
    });
  }

  deleteProject(id: number): void {
    this.projectService.delete(id).subscribe({
      next: () => {
        this.loadProjects();
        this.loadTasks();
      },
      error: (err: any) => {
        console.error('Error eliminando proyecto:', err);
      }
    });
  }

  deleteTask(id: number): void {
    this.taskService.delete(id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err: any) => {
        console.error('Error eliminando tarea:', err);
      }
    });
  }
}