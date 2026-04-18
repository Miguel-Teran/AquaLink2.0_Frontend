import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Reporte } from '../Models/reporte';
import { Observable } from 'rxjs';
import { reporte } from '../Components/reporte/reporte';
@Injectable({
  providedIn: 'root',
})

export class ReporteService {
  private apiUrl ='https://localhost:7160/api/Reporte';

  constructor (private http:HttpClient) {}

  ObtenerTodo() {
    return this.http.get<Reporte[]>(this.apiUrl);
  }

  InsertarReporte(reporte: Reporte): Observable<Reporte> {
  return this.http.post<Reporte>(this.apiUrl, reporte);
}

  DeleteReporte(id: number){
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  // En reporteService.ts
ActualizarReporte(id: number, reporte: Reporte) {
  return this.http.put(`${this.apiUrl}/${id}`, reporte);
}
}
