import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Estudiante {
  id: number;
  nombre: string;
  edad: number;
  matricula: string;
  prioridad: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientesService { 
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/estudiantes';

  // GET 
  list(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.apiUrl);
  }

  // POST 
  create(estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.post<any>(this.apiUrl, estudiante);
  }

  // PUT 
  update(id: number, estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, estudiante);
  }

  // DELETE 
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}