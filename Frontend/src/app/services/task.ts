import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateTaskDto } from '../interfaces/create-task.dto';
import { UpdateTaskStatusDto } from '../interfaces/update-task-status.dto';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:3000/api/tasks';

  constructor(private http: HttpClient) {}

  getAll(estado?: string): Observable<any> {
    if (estado && estado !== 'todos') {
      return this.http.get<any>(`${this.apiUrl}?estado=${estado}`);
    }

    return this.http.get<any>(this.apiUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  create(data: CreateTaskDto): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  update(id: number, data: CreateTaskDto): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  changeStatus(id: number, data: UpdateTaskStatusDto): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}/status`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}